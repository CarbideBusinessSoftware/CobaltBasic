const MongoClient = require('mongodb').MongoClient;
const ObjectID = require('mongodb').ObjectID;

//Connection URL and Database settings
const url = process.env.ATLAS_CONNECTION;
const settings = {useUnifiedTopology: true};

//Database and Collection Names
const dbName = 'carbide_business_solutions';
const colName = 'equipment';

//READ functions
const getEquipment = () => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log("Connected to DB for READ");
                const db = client.db(dbName);
                const collection = db.collection(colName);
                collection.find({}).toArray(function(err, docs) {
                    if(err) {
                        reject(err);
                    } else {
                        console.log("Found the requested equipment");
                        resolve(docs);
                        client.close();
                    }
                });
            }
        });
    });
    return myPromise;
}

const getEquipmentById = (id) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, async function(err, client) {
            if(err) {
                reject(err);
            }else {
                console.log("Connected to DB for READ by ID");
                const db = client.db(dbName);
                const collection = db.collection(colName);
                try {
                    const _id = new ObjectID(id);
                    const result = await collection.findOne({_id});
                    if(result) {
                        resolve(result);
                    }else {
                        reject({error: "ID not found in database"});
                    }
                    client.close();
                } catch(err) {
                    reject({error: "ID must be in ObjectID format"});
                }
            }
        });
    });
    return myPromise;
}

//CREATE function
const addEquipment = (item) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log("Connected to DB for CREATE");
                const db = client.db(dbName);
                const collection = db.collection(colName);
                collection.insertOne(item, (err, result) => {
                    if(err) {
                        reject(err);
                    } else {
                        console.log(result);
                        let response = {insertedCount :result.insertedCount};
                        response.insertedItem = result.ops[0]
                        resolve(response);
                        client.close();
                    }
                });
            }
        });
    });
    return myPromise;
}

//UPDATE: Put function
const updateEquipment = (id, item) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {
                reject(err);
            } else {
                console.log('Connected to DB for UPDATE: PUT');
                const db = client.db(dbName);
                const collection = db.collection(colName);
                collection.replaceOne({_id: ObjectID(id)}, item, {upsert: true},
                (err, result) => {
                    if(err) {
                        reject(err);
                    } else {
                        console.log("Put response from MongoDB",result);
                        let trimmedResult = {};
                        trimmedResult.modifiedItem = result.ops[0];
                        trimmedResult.modifiedCount = result.modifiedCount;
                        trimmedResult.modifiedItem._id = id;
                        resolve(trimmedResult);
                        client.close;
                    }
                });
            }
        });
    });
    return myPromise;
}

//UPDATE: Patch function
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
                    collection.updateOne({_id}, {$set: {...item}}, function (err, data){
                            if(err) {
                                reject(err);
                            }else{
                                let response = {modifiedCount: data.modifiedCount};
                                if(data.result.n > 0) {
                                    collection.find({_id}).toArray(function(err, docs){
                                            if(err) {
                                                reject(err);
                                            }else{
                                                response.modifiedItem = docs[0];
                                                resolve(response);
                                            }
                                        });
                                }else{
                                    resolve({error: "Nothing happened"});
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

//DELETE function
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
    getEquipment,
    getEquipmentById,
    addEquipment,
    updateEquipment,
    updateEquipmentValues,
    deleteEquipment
}