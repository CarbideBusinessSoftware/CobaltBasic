/* The Data Access Layer for contacts collection 
    -connects server to MongoDB database collection for contacts
    -allows full Create, Read, Update, and Delete functionality
*/
const MongoClient = require('mongodb').MongoClient; //Allows us to use MongoDB API
const ObjectID = require('mongodb').ObjectID;   //MongoDB's IDs are a unique type of object. Used to find the right contact object.

//Connection URL and Database settings
const url = process.env.ATLAS_CONNECTION;
const settings = {useUnifiedTopology: true};

//Database and Collection Names
const dbName = process.env.DATABASE_NAME;
const colName = 'contacts';

//READ functions. Allows us to view the content of the Contacts collection.
/* Function getContacts
Uses the MongoDB API to access the contact collection.
Returns an array of contact objects if successful, an error message otherwise*/
const getContacts = () => {
    const myPromise = new Promise((resolve, reject) => {    //Utilizes a promise
        MongoClient.connect(url, settings, function(err, client) {  //Connecting to the database
            if(err) {       //if we fail to connect to the database
                reject(err);    //Send back the error message
            } else {
                console.log("Connected to DB for contacts READ");
                const db = client.db(dbName); //interacting with the actual database
                const collection = db.collection(colName);  //interacting with the contacts database
                collection.find({}).toArray(function(err, docs) {   //MongoDB function to find every object inside the 
                    if(err) {   //if the find function fails
                        reject(err);    //Let the app server know
                    } else {    //otherwise
                        console.log("Found the requested contacts");
                        resolve(docs);  //send the array of contact objects in the promise
                        client.close(); //end connection with database
                    }
                });
            }
        });
    });
    return myPromise;   //returns the resolve or reject of the promise depending on success or failure
}

/* Function getContactById
Uses the MongoDB API to access a single contact object by its MongoDB ID*/
const getContactById = (id) => {
    const myPromise = new Promise((resolve, reject) => {    //Uses a promise to allow asynchrous behavior
        MongoClient.connect(url,settings, async function(err, client) { //Connect to the database
            if(err) {   //if the connection fails
                reject(err);    //return the error message to server API
            } else {
                console.log("Connected to DB for contacts read");
                const db = client.db(dbName);   //Access right database
                const collection = db.collection(colName);  //Access right collection
                try {
                    const _id = new ObjectID(id);
                    const result = await collection.findOne({_id}); //Use MongoDB findOne function 
                    if(result) {    //If found
                        resolve(result);    //Return the found contact object
                    } else {    //If not found
                        reject({error: "ID not found in database"});    //Return error message
                    }
                    client.close(); //End the connection to the database
                } catch(err) {  //In case the id given does not match Mongo ObjectID format
                    reject({error: "ID must be in ObjectID format"});
                }
            }
        });
    });
    return myPromise;
}
/* Function addContact
param contact: an object describing a contact to be added
Uses the MongoDB API to add a new contact to the contacts collection. If successful, 
returns a resolved promise in the form of an object containing both an insertedCount of one
and an inner object labeled insertedItem that represents the newly added contact object.*/
const addContact = (contact) => {
    const myPromise = new Promise((resolve, reject) => {    //Sets up promise, resolve is a success and reject is a failure
        MongoClient.connect(url, settings, async function(err, client) {    //Connect to the Mongo Database
            if(err) {   //If the connection fails, let the Service Layer know
                reject(err);
            } else {
                console.log("Connected to DB for contacts post");
                const db = client.db(dbName);   //Access right database
                const collection = db.collection(colName);  //Access right collection
                collection.insertOne(contact, (err, result) => {    //insertOne is a MongoDB function
                    if(err) {   //If an error occurs using the insertOne function
                        reject(err);    //Send the error message to the Service Layer
                    } else {    //If successfully added to the database
                        let response = {insertedCount : result.insertedCount};  //Use insertOne's output to send the newly added
                        response.insertedItem = result.ops[0];                  //object to the frontend, nested inside another object
                        resolve(response);
                        client.close(); //Close connection with database
                    }
                });
            }
        });
    });
    return myPromise;
}
/* function updateContact: A Put/Replace function. Old object replace with new object wholesale.
param id: a string representation of the MongoDB ObjectID of the contact object to replace
param item: a JSON object that represents what the replaced contact should become.
If successful, will replace the old contact object in the database and will return an object
that contains a modified count of 1 and an inner object labeled modifiedItem that represents the
newly replaced contact*/
const updateContact = (id, item) => {
    let myPromise = new Promise((resolve, reject) => {  //Using promise
        MongoClient.connect(url, settings, async function(err, client) {    //connect to database
            if(err) {   //If the mongo connection fails
                reject(err);    //send back an error message notifying the frontend
            } else {
                console.log("Connected to database for contact PUT/Replace");
                const db = client.db(dbName);   //access right database
                const collection = db.collection(colName);  //access right collection
                collection.replaceOne({_id : ObjectID(id)}, item, {upsert: true},   //Use MongoDB's replaceOne function
                (err, result) => {
                    if(err) {//If replaceOne fails, let the service layer know
                        reject(err);    
                    } else {    //If successful, create a new object to return to the service layer
                        let trimmedResult = {   //Trim off the fat from the giant object MongoDB gives us
                            modifiedItem : result.ops[0],   //Represents the object after it has been changed
                            modifiedCount : result.modifiedCount,   //Should be 1
                        };
                        trimmedResult.modifiedItem._id = id;    //Adds id excluded from result.ops[0].
                        resolve(trimmedResult); //Send successful object to Service Layer
                        client.close(); //End connection with MongoDB
                    }
                });
            }
        });
    });
    return myPromise;
}

module.exports = {
    getContacts,
    getContactById,
    addContact,
    updateContact
}