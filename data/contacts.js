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

/* function updateContactValues: A Patch function. Old object will change in the values included in the
request object. Best to use when you are adding or changing a single value in the contacts object.
param id: A string representation of the Mongo ObjectID of the contact to edit
param item: a JSON object with values to edit into the contact
If successful, will change values of the contact object in the database and will return an object containing
both a modified count*/
const updateContactValues = (id, item) => {
    const myPromise = new Promise((resolve, reject) => {    //uses promises. Resolve is success scenario, reject covers all failure scenarios
        MongoClient.connect(url, settings, function(err, client) {  //connect to mongo database
            if(err) {   //If the connection fails, let the service layer know
                reject(err);
            } else {    //Otherwise, proceed
                console.log("Connected to DB for Update: Patch");
                const db = client.db(dbName);   //access correct database
                const collection = db.collection(colName);  //access correct collection
                try {   //attempt to make a new object ID
                    const _id = new ObjectID(id);
                    collection.updateOne({_id}, {$set: {...item}}, function (err, data) {
                        if(err) {   //If updateOne fails to work
                            reject(err);    //Send the error message to the service layer
                        } else {    //Create an object to send to the service layer
                            let response = {modifiedCount : data.modifiedCount};    //grab the modified count
                            if(data.result.n > 0) { //If an actual changed occured
                                //We don't get the full modified object from updateOne so we need to use the find function to get it
                                collection.find({_id}).toArray(function(err,docs) { 
                                    if(err) {   //If we don't find it
                                        reject(err);    //Let the service layer know
                                    } else {    //Otherwise send them the response object after adding the changed object to it
                                        response.modifiedItem = docs[0];
                                        resolve(response);
                                    }
                                });
                            } else {    //A validly structured, but incorrect ID was given.
                                reject({error : "ID not found, no changes made"});
                            }
                        }
                    });
                } catch(err) {  //If the ID was invalid
                    reject({error : "ID has to be in ObjectID format"});
                }
            }
        });
    });
    return myPromise;
}

/* function deleteContact
param id: a string representation of the MongoDB ObjectID for the contact to be removed from the database
If successful, removes the contact object from the database and returns an object that contains both
a deletedItems count of 1 and a copy of the deleted contact*/
const deleteContact = (id) => {
    const myPromise = new Promise((resolve, reject) => {    //uses a promise
        MongoClient.connect(url, settings, function(err, client) {  //connect to mongodb server
            if(err) {   //if the connection fails
                reject(err);    //let the service layer know
            } else {    //If the connection is successful
                console.log("Connected to DB for contact DELETE");
                const db = client.db(dbName);   //connect into actual database
                const collection = db.collection(colName);  //connection to correct contact collection
                try {   //Attempt to delete the contact object
                    const _id = new ObjectID(id);   //convert id string into MongoDB ObjectID
                    collection.findOneAndDelete({_id}, function(err, data) {    //Use MongoDB findOneAndDelete function
                        if(err) {   //If the function failed
                            reject(err);    //Let the service layer know with an error message
                        } else {    //Return an object that describes how many objects were deleted (1) and an inner object representing the removed contact
                            if(data.lastErrorObject.n > 0) {    //If the ID was found
                                let response = {"deletedItems" : 1};
                                response.deletedItem = data.value;
                                resolve(response);  //Send the server a successful message
                            } else {    //If a validly structured ID that isn't in the database is given
                                reject({error: "ID doesn't exist in database"});    //Notify the Service layer of the bad request
                            }
                        }
                    });
                } catch(err) {  //If the request id doesn't match Mongo's ObjectID format
                    reject({error: "ID has to be in ObjectID format"}); //Let the service layer know
                }
            }
        });
    });
    return myPromise;
}

module.exports = {
    getContacts,
    getContactById,
    addContact,
    updateContact,
    updateContactValues,
    deleteContact
}