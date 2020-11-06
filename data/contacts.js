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

const addContact = (contact) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, async function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log("Connected to DB for contacts post");
                const db = client.db(dbName);   //Access right database
                const collection = db.collection(colName);  //Access right collection
                collection.insertOne(contact, (err, result) => {
                    if(err) {
                        reject(err);
                    } else {
                        let response = {insertedCount : result.insertedCount};
                        response.insertedItem = result.ops[0];
                        resolve(response);
                        client.close();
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
    addContact
}