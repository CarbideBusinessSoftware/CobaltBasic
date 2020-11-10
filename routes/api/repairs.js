const express = require('express');
const router = express.Router();
const {getRepairsList, getRepairById, addRepairRequest, updateRepair, 
        updateRepairValues, deleteRepair} = require('../../data/repairs');
const {notifyForRepair} = require('../../notifications/repairs');

//Get routers
router.get('/', async function(req, res) {
    try{
        const repairList = await getRepairsList();
        res.send(repairList);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

router.get('/:id', async function(req,res) {
    try{
        const repair = await getRepairById(req.params.id);
        res.send(repair);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Interal Server Issue, check logs");
        }
    }
});

//Post router
router.post('/', async function(req,res) {
    try {
        const newRequest = await addRepairRequest(req.body);
        res.send(newRequest);
        notifyForRepair(req.body);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal server issue, check logs");
        }
    }
});

//Put router
router.put('/:id', async function(req, res) {
    try {
        const updatedRequest = await updateRepair(req.params.id, req.body);
        res.send(updatedRequest);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//Patch router
router.patch('/:id', async function(req, res) {
    try {
        const updatedRequestValues = await updateRepairValues(req.params.id, req.body);
        res.send(updatedRequestValues);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//Delete router
router.delete('/:id', async function(req, res) {
    try {
        const repairRemoved = await deleteRepair(req.params.id);
        res.send(repairRemoved);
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
