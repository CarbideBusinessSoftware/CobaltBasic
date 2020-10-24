const express = require('express');
const router = express.Router();
const {getHistory, getHistoryByEquipmentId, addHistory, updateHistoryValues, deleteHistory} = require("../../data/history");

//Get routers
router.get('/', async function(req, res) {
    try{
        const fullHistory = await getHistory();
        res.send(fullHistory);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

router.get('/:id', async function(req,res) {
    try{
        const equipHistory = await getHistoryByEquipmentId(req.params.id);
        res.send(equipHistory);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Interal Server Issue, check logs");
        }
    }
});

//POST router
router.post('/', async function(req,res) {
    try {
        const newHistory = await addHistory(req.body);
        res.send(newHistory);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal server issue, check logs");
        }
    }
});

//PATCH router
router.patch('/:id', async function(req, res) {
    try {
        const updatedHistory = await updateHistoryValues(req.params.id, req.body);
        res.send(updatedHistory);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//DELETE router
router.delete('/:id', async function(req, res) {
    try {
        const itemRemoved = await deleteHistory(req.params.id);
        res.send(itemRemoved);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

module.exports = router;