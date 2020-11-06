/* The Data Access Layer for equipment collection 
    -connects server to MongoDB database collection for equipment
    -allows full Create, Read, Update, and Delete functionality
*/
const MongoClient = require('mongodb').MongoClient; //Allows us to use MongoDB API
const ObjectID = require('mongodb').ObjectID;       //Object ID's in Mongo are a unique object we need

//Connection URL and Database settings
const url = process.env.ATLAS_CONNECTION;           //Tells us what address the database lives
const settings = {useUnifiedTopology: true};        //Allows us to address depreciation warning

//Database and Collection Names
const dbName = process.env.DATABASE_NAME;           //Tells us the name of the database
const colName = 'equipment';                        //Tells us the collection

//READ functions
/* Function getEquipment
Uses the MongoDB API to access the equipment collection.
Returns an array of equipment objects if successful, an error message otherwise*/
const getEquipment = () => {
    const myPromise = new Promise((resolve, reject) => {    //Utilizes a promise to handle asynchronous execution of code
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {   //if we fail to connect to the database
                reject(err);    //Send back the error message
            } else {
                console.log("Connected to DB for equipment READ");
                const db = client.db(dbName);   //the actual database
                const collection = db.collection(colName);  //the actual collection in the database
                collection.find({}).toArray(function(err, docs) {   //finds and returns all objects in the collection
                    if(err) {   //If the execution of the find function fails
                        reject(err);    //send the error message
                    } else {    //If successful
                        console.log("Found the requested equipment");
                        resolve(docs);  //docs is the array of equipment objects. Will be returned by the promise
                        client.close(); //Closes the connection to the database
                    }
                });
            }
        });
    });
    return myPromise;   //returns the resolve or reject depending on success or failure.
}
/* Function getEquipmentById
Uses the MongoDB API to access a given equipment object by its MongoDB id.
Since MongoID's are unique to each object, this function will either return exactly one equipment
object or an error message*/
const getEquipmentById = (id) => {
    const myPromise = new Promise((resolve, reject) => {    //Again utilizes a promise
        MongoClient.connect(url, settings, async function(err, client) {    //connecting to database
            if(err) {   //if connection fails
                reject(err);    //send error message
            }else {
                console.log("Connected to DB for READ by ID");
                const db = client.db(dbName);   //the actual database
                const collection = db.collection(colName);  //the actual collection
                try {
                    const _id = new ObjectID(id);
                    const result = await collection.findOne({_id}); //attempt to find the object that has the requested MongoID
                    if(result) { //If found,
                        resolve(result);    //return the object
                    }else { //Otherwise
                        reject({error: "ID not found in database"}); //return an error message stating the object wasn't found
                    }
                    client.close(); //close the connection to the database
                } catch(err) {  //If the id given in the request cannot be converted into a MongoDB ObjectID
                    reject({error: "ID must be in ObjectID format"});   //Notify the frontend with an error message
                }
            }
        });
    });
    return myPromise;   //Return the requested equipment object or the proper error message
}

//CREATE function
/* Function addEquipment
Param item: an object describing equipment to add
Uses the MongoDB API to add a new equipment object to the database
If successful, returns an object with an insertedCount value of 1 and an insertedItem with a value of the newly added object.*/
const addEquipment = (item) => {
    const myPromise = new Promise((resolve, reject) => {    //again uses a promise. Resolve is successful, reject is failure result.
        MongoClient.connect(url, settings, function(err, client) {  //connect to database
            if(err) {   //If we fail to connect to database
                reject(err);    //Let the front end know that we didn't connect
            } else {    //Otherwise, proceed
                console.log("Connected to DB for equipment CREATE");
                const db = client.db(dbName);   //actual database
                const collection = db.collection(colName);  //actual collection
                collection.insertOne(item, (err, result) => {   //Uses Mongo function insertOne to add new equipment object
                    if(err) {   //If the parameter item given to insert one doesn't match what is expected
                        reject(err);    //Send an error message why insertOne didn't work
                    } else {    //If successful
                        let response = {insertedCount :result.insertedCount};   //Generate response to be an object with the value of added items
                        response.insertedItem = result.ops[0]   //Grab the successfully added equipment object and add that to the response
                        resolve(response);  //return the response
                        client.close(); //Close connection to database
                    }
                });
            }
        });
    });
    return myPromise;   //return the object containing a count description and the added equipment object itself
}

//UPDATE: Put/Replace function
/* Function updateEquipment
Param id: the MongoID of the equipment item we want to replace.
Param item: the JSON representation of the equipment item that will replace the old one.
Uses the MongoDB API to replace an equipment item with a new equipment item
If successful, returns an object containing a modifiedCount with a value of 1 and a modifiedItem with a value 
of the equipment object that replaced the old one. Will return error message otherwise.*/
const updateEquipment = (id, item) => {
    const myPromise = new Promise((resolve, reject) => {    //Promise again
        MongoClient.connect(url, settings, function(err, client) {  //Connecting to database again
            if(err) {   //if connection fails
                reject(err);    //sends error message that connection failed
            } else {
                console.log('Connected to DB for equipment UPDATE: PUT');
                const db = client.db(dbName);   
                const collection = db.collection(colName);
                collection.replaceOne({_id: ObjectID(id)}, item, {upsert: true},    //MongoDB replaceOne function
                (err, result) => {
                    if(err) {   //if replaceOne fails
                        reject(err);    //tell the frond end why.
                    } else {    //Otherwise
                        let trimmedResult = {}; //create a new object to return
                        trimmedResult.modifiedItem = result.ops[0]; //Grab the new equipment item that replace the old one
                        trimmedResult.modifiedCount = result.modifiedCount; //Catch the count of how many items were replaced, should be one
                        trimmedResult.modifiedItem._id = id;    //Add the same MongoDB to the newly changed equipment item
                        resolve(trimmedResult); //Return the descriptive item
                        client.close(); //Close connection with the database
                    }
                });
            }
        });
    });
    return myPromise;   //Return either the resolve senario or any of the reject senarios in a promise format
}

//UPDATE: Patch function
/* Function updateEquipmentValues
param id: the MongoID of the equipment item to edit.
param item: an object representing all values you wish to edit. If a value is obmitted from this edit request, the old value will stand.
Uses the MongoDB API to edit an equipment object.
Differs from updateEquipment function because it only changes key value pairs that are included int the item param.
Returns an object containing a modifiedCount value (should be 1) and a modified item with the value of the modified
equipment object. If it fails, returns the error message describing why.*/
const updateEquipmentValues = (id, item) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log('Connected to DB for UPDATE: PATCH');
                const db = client.db(dbName);
                const collection = db.collection(colName);
                try {
                    const _id = new ObjectID(id);
                    collection.updateOne({_id}, {$set: {...item}}, function (err, data){    //MongoDB updateOne function
                            if(err) {   
                                reject(err);
                            }else{
                                let response = {modifiedCount: data.modifiedCount}; //Capturing the number of items edited
                                if(data.result.n > 0) { //If at least one item changed
                                    collection.find({_id}).toArray(function(err, docs){ //Since updateOne doesn't return the changed item, we need to use the find function to get it
                                            if(err) {
                                                reject(err);
                                            }else{
                                                response.modifiedItem = docs[0];
                                                resolve(response);
                                            }
                                        });
                                }else{
                                    resolve({error: "Nothing happened"});   //This means no item was changed.
                                }
                            }
                        });
                } catch(err) {
                    reject({error: "ID has to be in ObjectID format"}); //If the id given doesn't match MongoID's format, this error message will be sent.
                }
            }
        });
    });
    return myPromise;
}

//DELETE function
/* Function deleteEquipment
param id: the MongoID of the equipment object to delete
This function takes the equipment's id to attempt a removal.*/
const deleteEquipment = (id) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, async function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log("Connected to DB for DELETE");
                const db = client.db(dbName);
                const collection = db.collection(colName);
                try {
                    const _id = new ObjectID(id);
                    collection.findOneAndDelete({_id}, function (err, data) {   //MongoDB function that looks for an object to remove
                        if(err) {
                            reject(err);
                        }else{
                            if(data.lastErrorObject.n > 0) {
                                let response = {"deletedItems" : 1};    //Creates an object to describe how many items were deleted
                                response.deletedItem = data.value;      //adds on a description of the object that was deleted
                                resolve(response);                      //Returns that object to the front end
                            }else{
                                resolve({error: "ID doesn't exist in Database"});   //If that id doesn't exist, let the front end know.
                            }
                        }
                    });
                } catch(err) {
                    reject({error: "ID has to be in ObjectID format"}); //If the id isn't in the right format, let the front end know.
                }
            }
        });
    });
    return myPromise;
}

//Exports the functions so they can be used by the server routes
module.exports = {
    getEquipment,
    getEquipmentById,
    addEquipment,
    updateEquipment,
    updateEquipmentValues,
    deleteEquipment
}