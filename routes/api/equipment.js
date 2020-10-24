const express = require('express');
const router = express.Router();
const {getEquipment, getEquipmentById, addEquipment, updateEquipment, updateEquipmentValues, deleteEquipment} = require('../../data/equipment');

//Get routers
router.get('/', async function(req, res) {
    try{
        const equipment = await getEquipment();
        res.send(equipment);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

router.get('/:id', async function(req,res) {
    try{
        const equip = await getEquipmentById(req.params.id);
        res.send(equip);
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
        const newEquip = await addEquipment(req.body);
        res.send(newEquip);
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
        const updatedItem = await updateEquipment(req.params.id, req.body);
        res.send(updatedItem);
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
        const updatedIValues = await updateEquipmentValues(req.params.id, req.body);
        res.send(updatedIValues);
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
        const itemRemoved = await deleteEquipment(req.params.id);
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
