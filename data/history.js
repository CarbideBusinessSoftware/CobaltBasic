/* The Data Access Layer for history collection 
    -connects server to MongoDB database collection for history
    -allows full Create, Read, Update, and Delete functionality
*/
const MongoClient = require('mongodb').MongoClient; //Allows us to use MongoDB API
const ObjectID = require('mongodb').ObjectID;       //Object ID's in Mongo are a unique object we need

//Connection URL and Database settings
const url = process.env.ATLAS_CONNECTION;           //Tells us what address the database lives
const settings = {useUnifiedTopology: true};        //Allows us to address depreciation warning

//Database and Collection Names
const dbName = process.env.DATABASE_NAME;
const colName = 'history';

//READ functions
/* Function getHistory
Uses the MongoDB API to access the history collection.
Returns an array of history objects if successful, an error message otherwise*/
const getHistory = () => {
    const myPromise = new Promise((resolve, reject) => {    //Uses promises to handle asynchronous behavior.
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {   //If we fail to connect to the database
                reject(err);    //Let the frontend know the connection failed
            } else {
                console.log("Connected to DB for history READ");
                const db = client.db(dbName);   //the actual database
                const collection = db.collection(colName);  //the actual history collection
                collection.find({}).toArray(function(err, docs) {   //Search for all objects in the history collection. MongoDB function.
                    if(err) {   //If the find function fails
                        reject(err);    //Notify the frontend
                    } else {    //If successful
                        console.log("Found the requested history");
                        resolve(docs);  //Return the array with the given history
                        client.close(); //Close connection with database
                    }
                });
            }
        });
    });
    return myPromise;   //Returns a promise, which will become either an array of the complete history or an error message
}
/* Function getHistoryByEquipmentId
param Equipment_ID: the MongoID for the related Equipment the history covers.
Returns the history of a given equipment item. Unlike other get by id functions, this doesn't use the history's MongoID. 
Instead, it uses a copy of an equipment's MongoID that is stored inside each history object.*/
const getHistoryByEquipmentId = (Equipment_ID) => {
    const myPromise = new Promise((resolve, reject) => {    //Uses a promise 
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {   //if connection fails
                reject(err);    //let the frontend know the connection failed.
            } else {
                const db = client.db(dbName);   //the acutal database
                const collection = db.collection(colName);  //the actual collection
                //MongoDB function. Looks and returns any history object that has the Equipment_ID key with the right value
                collection.find({Equipment_ID}).toArray(function (err, docs) {  
                    if(err) {   //if the find fails
                        reject(err);    //tell the frontend that it failed
                    } else { //if successful
                        resolve(docs);  //return the history object that contains the right Equipment_ID value
                        client.close(); //end the connection between the database and the server
                    }
                });
            }
        });
    });
    return myPromise;   //returns the resolve or reject of the promise.
}

//CREATE function
/* Function addHistory
param historyItem: An object to represent the history of an equipment item. Includes repairs and PM history arrrays.
If successful, adds a new history object to the database and returns an object containing the newly added history object.
Otherwise, an error message will be returned to the API.*/
const addHistory = (historyItem) => {
    const myPromise = new Promise((resolve, reject) => {    //uses a promise
        MongoClient.connect(url, settings, function(err, client) {  //connect to database
            if(err) {   //if connection failed
                reject(err);    //let server know
            } else {
                const db = client.db(dbName);   //actual database we are connected to
                const collection = db.collection(colName);  //get connected to the collection we want to add to
                collection.insertOne(historyItem, (err, result) => {    //Takes the historyItem param and attempts to add it to the history collection
                    if(err) {   //if it fails
                        reject(err);    //tell the Server why it didn't work
                    } else {
                        let response = {insertedCount :result.insertedCount};   //create object to report sucess. Includes count of added history objects
                        response.insertedItem = result.ops[0];  //Add the inserted history object to the response.
                        resolve(response);  //return the response
                        client.close(); //close the database connection
                    }
                });
            }
        });
    });
    return myPromise;
}

//Update PATCH function
/* Function updateHistoryValues
param id: the MongoDB id for the history object to edit.
param item: the key values we wish to edit in the history object.
If successful, adjusts values inside a history object and returns an object containing a modifiedCount of 1 and the updated object.
If it fails, returns an error message explaining why*/
const updateHistoryValues = (id, item) => {
    const myPromise = new Promise((resolve, reject) => {    //uses a promise
        MongoClient.connect(url, settings, function(err, client) {  //Connect to the database
            if(err) {   //if connection doesn't work
                reject(err);    //Notify the Server that the connection didn't work
            } else {
                console.log('Connected to DB for history UPDATE: PATCH');
                const db = client.db(dbName);
                const collection = db.collection(colName);
                try {
                    const _id = new ObjectID(id);   //Turn id into MongoDB ID object
                    //updateOne is a mongoDB function used to change some values inside an object in the collection
                    collection.updateOne({_id}, {$set: {...item}}, function (err, data){
                            if(err) {   //if updateOne fails 
                                reject(err);    //then tell the server
                            }else{
                                let response = {modifiedCount: data.modifiedCount};
                                if(data.result.n > 0) { //if at least one item changed
                                    collection.find({_id}).toArray(function(err, docs){ //use the separate MongoDB find function to get the edited item
                                            if(err) {   //if not found
                                                reject(err);    //tell the server it wasn't found
                                            }else{
                                                response.modifiedItem = docs[0];    //Add the modifiedItem to the response
                                                resolve(response);  //Return the response
                                            }
                                        });
                                }else{
                                    resolve({error: "Nothing happened"});   //If no items were changed
                                }
                            }
                        });
                } catch(err) {
                    reject({error: "ID has to be in ObjectID format"}); //Error message for when the id given doesn't match the MongoID format
                }
            }
        });
    });
    return myPromise;   //return the result object containing the edited history object or an error message
}
/* Function deleteHistory
param id: the MongoId of the history item to delete*/
const deleteHistory = (id) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, async function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log("Connected to DB for DELETE");
                const db = client.db(dbName);
                const collection = db.collection(colName);
                try {
                    const _id = new ObjectID(id);   //turn history item's id into a Mongo ObjectID 
                    //findOneAndDelete: MongoDB function that deletes the first object in the history collection that has the matching MongoID
                    collection.findOneAndDelete({_id}, function (err, data) {
                        if(err) {
                            reject(err);
                        }else{
                            if(data.lastErrorObject.n > 0) {
                                let response = {"deletedItems" : 1};
                                response.deletedItem = data.value;
                                resolve(response);
                            }else{
                                resolve({error: "ID doesn't exist in Database"})
                            }
                        }
                    });
                } catch(err) {
                    reject({error: "ID has to be in ObjectID format"});
                }
            }
        });
    });
    return myPromise;
}

module.exports = {
    getHistory,
    getHistoryByEquipmentId,
    addHistory,
    updateHistoryValues,
    deleteHistory
}