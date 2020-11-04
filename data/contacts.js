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

//READ functions
/* Function getEquipment
Uses the MongoDB API to access the equipment collection.
Returns an array of equipment objects if successful, an error message otherwise*/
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

module.exports = {
    getContacts
}