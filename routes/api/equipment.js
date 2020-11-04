const express = require('express'); //Using express to create our server
const router = express.Router();    //Using express routers to get all functionality accessible to frontend
//Data Access Layer functions for Reading, Creating, Updating, and Deleting equipment objects
const {getEquipment, getEquipmentById, addEquipment, updateEquipment, updateEquipmentValues, deleteEquipment} = require('../../data/equipment');

//All router functions will have a first parameter to describe the tailend of the URI and a function to execute when
//the router is called to. The param req represents the request the frontend sends. The param res represents the response
// to send back, whether successful or not.

//Get routers: Returns equipment objects

//Get all equipment items
router.get('/', async function(req, res) {  //needs to be an async function since getEquipment() returns a promise
    try{
        const equipment = await getEquipment(); //Uses await because of promise usage. If successful, will return the array of equipment objects
        res.send(equipment);    //Send the equipment array to the frontend
    } catch(err) {  // If the attempt failed
        console.log(err);   //Write the detailed log to the server
        res.status(500).send('Internal Server Issue, check logs');  //Send a basic message to check server logs
    }
});

//Get the specific equipment object by passing the Mongo ID at the end of the URI
router.get('/:id', async function(req,res) {    //by doing /:id, that becomes req.params.id
    try{    //attempt to access the right equipment item
        const equip = await getEquipmentById(req.params.id);    //Use Data Access Layer promise function to get the desired equipment
        res.send(equip);    //If successful, send the frontend the requested equipment item
    } catch(err) {  //If something went wrong
        if(err.error) { //Check if the error was caused by a bad request
            res.status(400).send(err);  //Send a 400 level error
        } else {
            console.log(err);   //If the error was caused by incorrectly written code on the server
            res.status(500).send("Interal Server Issue, check logs");   //Let the front end know that something went wrong with the server with a 500 error
        }
    }
});

//Post router: Used to add equipment objects to the database collection
router.post('/', async function(req,res) {  //req allows us to access the object the frontend sends us
    try {   //Attempt to add a new equipment object
        const newEquip = await addEquipment(req.body);  //req.body is the object the frontend sends
        res.send(newEquip); //If successful, return an object containing the added equipment count and a copy of the successfully added object 
    } catch(err) {  //If adding a new equipment object fails
        if(err.error) { //Check if the failure is caused by a bad request
            res.status(400).send(err);  //Sent the front end a bad request message of level 400.
        } else {    //If the error was caused by bad code in the backend
            console.log(err);   //Print the detailed error on the server
            res.status(500).send("Internal server issue, check logs");  //Send a general error message to tell the end user to check the server logs.
        }
    }
});

//Put router: Used to replace wholesale an equipment object with a new one. Best used when we need to drastically restructure equipment objects
router.put('/:id', async function(req, res) {
    try {
        const updatedItem = await updateEquipment(req.params.id, req.body); //req.params.id is in URI and req.body will be from the fetch request's body.
        res.send(updatedItem);  //If successful send an object containing a count of changed items as well as a copy of the changed object.
    } catch(err) {  //If an error occured
        if(err.error) { //Was the error caused by the frontend? (Typically occurs when the id isn't in the database)
            res.status(400).send(err);  //Let the frontend know
        } else {    //If the error occured on the backend
            console.log(err);   //Print to the server console the detail error
            res.status(500).send("Internal Server issue, check logs");  //Send the frontend a message to check the server console for the detailed error description
        }
    }
});

//Patch router: Used to update values within an equipment object. Only changes what is included in the request body object.
router.patch('/:id', async function(req, res) {
    try {
        const updatedIValues = await updateEquipmentValues(req.params.id, req.body);    //async and await are used since the update function returns a promise.
        res.send(updatedIValues);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);  //Frontend error
        } else {
            console.log(err);   //backend error
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//Delete router: Used to remove an equipment object from the database. Only needs the id in the URI
router.delete('/:id', async function(req, res) {
    try {
        const itemRemoved = await deleteEquipment(req.params.id);   //Use promise function to remove the equipment object
        res.send(itemRemoved);  //Returns a copy of the removed object inside another object that also contains the delete count
    } catch(err) {  //Any errors?
        if(err.error) { //Frontend caused?
            res.status(400).send(err);  //Send back the error message
        } else {    //Backend caused?
            console.log(err);   //Print out detailed error message to the server's console
            res.status(500).send("Internal Server issue, check logs");  //Tell the frontend to examine the backends code.
        }
    }
});

module.exports = router;
