const express = require('express');
const router = express.Router();
const {getHistory, getHistoryByEquipmentId, addHistory, updateHistoryValues, deleteHistory} = require("../../data/history");

//Get routers
/* Get all History route
Responds with an array of all history objects.*/
router.get('/', async function(req, res) {
    try{    //Attempt to use Data access layer getHistory function
        const fullHistory = await getHistory();
        res.send(fullHistory);  //If successful, send the array of history to frontend.
    } catch(err) {  //If something went wrong with server (request can't be bad since there is no param or body)
        console.log(err);   //Print detailed error message to server console.
        res.status(500).send('Internal Server Issue, check logs');  //Send 500 level error to Client
    }
});

/* Get a single history object by the Equipment MongoID Router
Note that the id here is not the history object's MongoID. Instead, it is the MongoID of the corresponding equipment item.
All history objects will contain both their own MongoID and the equipment's MongoID.*/
router.get('/:id', async function(req,res) {
    try{    //Attempt to use data access layer function getHistoryByEquipmentId.
        const equipHistory = await getHistoryByEquipmentId(req.params.id);
        res.send(equipHistory); //If successful, send the requested history to the frontend.
    } catch(err) {  //If something went wrong
        if(err.error) { //If the client makes a bad request (an invalid id, for example).
            res.status(400).send(err);  //Send a level 400 error to frontend.
        } else {    //If the error is caused by badly written code.
            console.log(err);   //Log out the details of the error to the server's console.
            res.status(500).send("Interal Server Issue, check logs");   //Notify the frontend with a level 500 error.
        }
    }
});

/*Post a new history router 
Expects an object describing the new history made for an equipment object.
Returns an object containing the new history object made if successful. Error message otherwise.
Use this post router in tandem with the equipment post router so that every equipment item has a history.
Make sure to include the MongoID of the equipment item this history will cover.*/
router.post('/', async function(req,res) {
    try {   //Attempt adding a history object to the database through addHistory function from Data Access Layer.
        const newHistory = await addHistory(req.body);  //req.body is an object from the Client describing the history to add
        res.send(newHistory);   //If successful, send the new history item to the frontend within an object.
    } catch(err) {  //If something went wrong during the try phase
        if(err.error) { //If the error was caused by a bad request checked for by the addHistory error checks
            res.status(400).send(err);  //Send a level 400 bad request error
        } else {    //If error was written by bad code
            console.log(err);   //Detailed error message on server console.
            res.status(500).send("Internal server issue, check logs");  //Send level 500 error to frontend.
        }
    }
});

//Potential todo: Put router for history. Would need Data Access Layer function in order to work.

/*Patch a history object router 
Changes one or more history object values. Expects an object containing the values to change within a history object.
The id this router expects in the URI is the actual Mongo ObjectID of the history object.
Use this route to add to PM and Repairs history.*/
router.patch('/:id', async function(req, res) { //Mongo ObjectID of history item included in URI
    try {   //Attempt to run updateHistoryValues function from Data Access Layer
        const updatedHistory = await updateHistoryValues(req.params.id, req.body);
        res.send(updatedHistory);   //If successful, send an object containing the changed history object
    } catch(err) {  //If something went wrong
        if(err.error) { //If the error comes from a client bad request
            res.status(400).send(err);  //Send a bad request error (level 400)
        } else {    //If the error comes from a server issue.
            console.log(err);   //Print full error message to server logs
            res.status(500).send("Internal Server issue, check logs");  //Send level 500 error.
        }
    }
});

/*DELETE router 
Expects the Mongo ObjectID of a history item. If the ID is in the database, that history will be deleted.
Should only delete a history object if the equipment item is also deleted.*/
router.delete('/:id', async function(req, res) {    //async is used for these routes because data access layer functions return a promise.
    try {
        const itemRemoved = await deleteHistory(req.params.id); //Await used to wait for promise to be fulfilled.
        res.send(itemRemoved);  //If successful, send an object describing the deleted history.
    } catch(err) {  //If something goes wrong
        if(err.error) { //If the error was a bad request specifically checked for by the deleteHistory function.
            res.status(400).send(err);  //Send a bad request level 400 error.
        } else {    //If the error was specifically expected.
            console.log(err);   //log the detailed error description to the server's console.
            res.status(500).send("Internal Server issue, check logs");  //Send the frontend a 500 level error.
        }
    }
});

module.exports = router;