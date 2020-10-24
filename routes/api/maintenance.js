const express = require('express');
const router = express.Router();
const {getMaintenanceList, getMaintenanceRequestById, addMaintenanceRequest, 
    updateMaintenance, updateMaintenanceValues, deleteMaintenance} = require('../../data/maintenance');

//Get routers
router.get('/', async function(req, res) {
    try{
        const maintenanceList = await getMaintenanceList();
        res.send(maintenanceList);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

router.get('/:id', async function(req,res) {
    try{
        const maintenance = await getMaintenanceRequestById(req.params.id);
        res.send(maintenance);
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
        const newRequest = await addMaintenanceRequest(req.body);
        res.send(newRequest);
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
        const updatedRequest = await updateMaintenance(req.params.id, req.body);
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
        const updatedRequestValues = await updateMaintenanceValues(req.params.id, req.body);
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
        const requestRemoved = await deleteMaintenance(req.params.id);
        res.send(requestRemoved);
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
