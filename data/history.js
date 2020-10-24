const MongoClient = require('mongodb').MongoClient;
const ObjectID = require('mongodb').ObjectID;

//Connection URL and Database settings
const url = process.env.ATLAS_CONNECTION;
const settings = {useUnifiedTopology: true};

//Database and Collection Names
const dbName = 'carbide_business_solutions';
const colName = 'history';

//READ functions
const getHistory = () => {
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
                        console.log("Found the requested history");
                        resolve(docs);
                        client.close();
                    }
                });
            }
        });
    });
    return myPromise;
}

const getHistoryByEquipmentId = (Equipment_ID) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {
                reject(err);
            } else {
                const db = client.db(dbName);
                const collection = db.collection(colName);
                collection.find({Equipment_ID}).toArray(function (err, docs) {
                    if(err) {
                        reject(err);
                    } else {
                        resolve(docs);
                        client.close();
                    }
                });
            }
        });
    });
    return myPromise;
}

//CREATE function
const addHistory = (historyItem) => {
    const myPromise = new Promise((resolve, reject) => {
        MongoClient.connect(url, settings, function(err, client) {
            if(err) {
                reject(err);
            } else {
                const db = client.db(dbName);
                const collection = db.collection(colName);
                collection.insertOne(historyItem, (err, result) => {
                    if(err) {
                        reject(err);
                    } else {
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

//Update PATCH function
const updateHistoryValues = (id, item) => {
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
    getHistory,
    getHistoryByEquipmentId,
    addHistory,
    updateHistoryValues,
    deleteHistory
}