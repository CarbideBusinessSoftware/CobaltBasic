const express = require('express'); //Using express to create our server
const router = express.Router();    //Using express routers to get all functionality accessible to frontend
//Data Access Layer functions for Reading, Creating, Updating, and Deleting contacts
const {getContacts} = require('../../data/contacts');

//Get routers: allows us to read or get contacts
//Get all contacts in an array
router.get('/', async function(req, res) {
    try {
        const contacts = await getContacts();
        res.send(contacts);
    } catch (err) {
        console.log(err);
        res.status(500).send("Internal server Issue, check server logs");
    }
});

module.exports = router;