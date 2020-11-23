import React, {useState} from "react";
import {Alert, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button} from "reactstrap";
import "../../stylesheets/form.css";
import "../../stylesheets/PriorityWigit.css";

function AddNewEquipment({equipmentList, setEquipment, widget}) {
    const [machineID, setID] = useState("");
    const [serial, setSerial] = useState("");
    const [manufacturer, setManufacturer] = useState("");
    const [modelNum, setModelNum] = useState("");
    const [priority, setPriority] = useState(1);
    const [machineType, setMachineType] = useState("");
    const [location, setLocation] = useState("");
    const [companyID, setCompanyID] = useState("");
    const [modal, setModal] = useState(false);
    const [alert, setAlert] = useState(false);
    const [alertMsg, setAlertMsg] = useState("");
    const toggle = () => setModal(!modal);
    const onDismiss = () => setAlert(false);

    const closeForm = () => {
        setID("");
        setSerial("");
        setManufacturer("");
        setModelNum("");
        setPriority(1);
        setMachineType("");
        setLocation("");
        setCompanyID("");
        toggle();
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const addedEquipment = {
            Machine_ID : machineID,
            Serial_Number : serial,
            Manufacturer : manufacturer,
            Model_Number : modelNum,
            Priority : priority,
            Machine_Type : machineType,
            Location : location,
            Company_ID : companyID 
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/equipment`, {
            method : "POST",
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(addedEquipment)
        }).then(response => response.json()).then(res => {
            if(equipmentList) {
                let equipCopy = [...equipmentList];
                equipCopy.push(res.insertedItem);
                setEquipment(equipCopy);
            }
            setAlertMsg(machineID);
            setAlert(true);
            const addedHistory = {      //create a history item for the new equipment
                Equipment_ID : res.insertedItem._id,
                PM_History : [],
                Repairs_History : []
            }
            fetch(`${process.env.REACT_APP_API_URL}/api/history/`, { //and post it as a new history item
                method : "POST",
                headers : {'Content-Type' : 'application/json'},
                body : JSON.stringify(addedHistory)
            });
        }).then(() => closeForm());
    }

    let renderButton = widget ? 
        <Button className = "widget-button mr-0" color = "primary" block onClick = {toggle}>Add New Equipment</Button>
        : <Button color = "primary" block onClick = {toggle}>Add New Equipment</Button>;

    return(
        <div className = "addequipment">
            {renderButton}
            <Modal isOpen = {modal} className = "modalform" toggle = {toggle}>
                <ModalHeader key = "addhead" toggle = {toggle}>Add New Equipment</ModalHeader>
                <ModalBody><Form onSubmit = {handleSubmit}>
                    <FormGroup>
                        <Label for = "machineID">Machine ID</Label>
                        <Input type = "text" placeholder = "Machine ID" id = "machineID"
                            value = {machineID} required onChange = {({target}) => setID(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "serial">Serial Number</Label>
                        <Input type = "text" placeholder = "Serial Number" id = "serial"
                            value = {serial} required onChange = {({target}) => setSerial(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "manufacturer">Manufacturer</Label>
                        <Input type = "text" placeholder = "Manufacturer" id = "manufacturer"
                            value = {manufacturer} required onChange = {({target}) => setManufacturer(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "modelnumber">Model Number</Label>
                        <Input type = "text" placeholder = "Model Number" id = "modelnumber"
                            value = {modelNum} required onChange = {({target}) => setModelNum(target.value)}/>
                    </FormGroup>
                    <Label>Machine Priority</Label>
                    <FormGroup inline>
                            <Label className = "label">Low</Label>
                            <Label className = "label">Medium</Label>
                            <Label className = "label">High</Label>
                        </FormGroup>
                    <FormGroup>
                        <FormGroup check inline className = "radio-button">
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setPriority(1)} checked = {priority === 1}/>
                                1
                            </Label>
                        </FormGroup>
                        <FormGroup check inline className = "radio-button">
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setPriority(2)} checked = {priority === 2}/>
                                2
                            </Label>
                        </FormGroup>
                        <FormGroup check inline className = "radio-button">
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setPriority(3)} checked = {priority === 3}/>
                                3
                            </Label>
                        </FormGroup>
                        <FormGroup check inline className = "radio-button">
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setPriority(4)} checked = {priority === 4}/>
                                4
                            </Label>
                        </FormGroup>
                        <FormGroup check inline className = "radio-button">
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setPriority(5)} checked = {priority === 5}/>
                                5
                            </Label>
                        </FormGroup>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "machinetype">Machine Type</Label>
                        <Input type = "text" placeholder = "Machine Type" id = "machinetype"
                            value = {machineType} required onChange = {({target}) => setMachineType(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "location">Location</Label>
                        <Input type = "text" placeholder = "Location" id = "location"
                            value = {location} required onChange = {({target}) => setLocation(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "companyid">Company ID</Label>
                        <Input type = "text" placeholder = "Company ID" id = "companyid"
                            value = {companyID} required onChange = {({target}) => setCompanyID(target.value)}/>
                    </FormGroup>
                    <Button color = "primary" type = "submit" block>Add New Equipment</Button>
                </Form></ModalBody>
            </Modal>
            <Alert color = "info" isOpen = {alert} toggle = {onDismiss}>
                New Equipment with Machine ID: {alertMsg} has been added.
            </Alert>
        </div>
    )
}

export default AddNewEquipment;