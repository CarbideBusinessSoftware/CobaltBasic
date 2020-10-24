import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button} from "reactstrap";
import {formDate} from '../../config/dateDisplay';

function AddNewMaintenance({prevent, setPrevent, equipment, currentUser}) {
    let dateToday = formDate(Date.now());
    const [machineID, setID] = useState("");
    const [date, setDate] = useState(dateToday);
    const [frequency, setFrequency] = useState(7);
    const [PMItems, setItems] = useState("");
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    const closeForm = () => {
        setID("");
        setDate("");
        setFrequency(7);
        setItems("");
        toggle();
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        let Equipment_ID;
        equipment.forEach((item, index) => {
            if(item.Machine_ID === machineID) {
                Equipment_ID = item._id;
            }
        });
        let tempNum = typeof frequency === typeof "a string" ? parseInt(frequency) : frequency;
        const addedRequest = {
            Machine_ID : machineID,
            Equipment_ID,
            Date_Scheduled : (new Date(date)).setDate(new Date(date).getDate() + 1), 
            PM_Frequency : tempNum,
            PM_Items : PMItems.split("\n"),
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/maintenance`, {
            method : 'POST',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(addedRequest)
        }).then(response => response.json()).then(res => {
            let preventCopy = [...prevent];
            preventCopy.push(res.insertedItem);
            setPrevent(preventCopy);
        }).then(() => closeForm());
    }
    
    const displayEquipmentOptions = equipment.map((item, index) => {
        return (
            <option key = {index} value = {item.Machine_ID}>{item.Machine_ID}</option>
        )
    });

    let renderCustom = (frequency !== 7 && frequency !== 30 && frequency !== 180 && frequency !== 365) ? 
            <FormGroup>
                <Label for = "">Number of Days</Label>
                <Input type = "number" min = {1} value = {frequency} required onChange = {({target}) => setFrequency(target.value)}/>
            </FormGroup> 
            : null;


    return(
        <div className = "addmaintenance">
            <Button color = "primary" block onClick = {toggle}>Create New PM</Button>
            <Modal isOpen = {modal} className = "modelform">
                <ModalHeader key = "addhead" toggle = {toggle}>Add New Maintenance Request</ModalHeader>
                <ModalBody><Form onSubmit = {handleSubmit}>
                    <FormGroup>
                        <Label for = "machineID">Machine ID</Label>
                        <Input type = "select" placeholder = "Machine ID" id = "machineID" value = {machineID} 
                        required onChange = {({target}) => setID(target.value)} aria-required = "true">
                            <option value = "">--Select a Machine ID --</option>
                            {displayEquipmentOptions}
                        </Input>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "pmitems">PM Items. Separate each item with a return key press.</Label>
                        <Input type = "textarea" placeholder = "Maintenance Items" id = "pmitems" 
                            value = {PMItems} required onChange = {({target}) => setItems(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "schedule">Schedule First Maintenance</Label>
                        <Input type = "date" id = "schedule" 
                            value = {date} required onChange = {({target}) => setDate(target.value)}/>
                    </FormGroup>
                    <FormGroup tag = "fieldset"><Label>Maintenance Frequency</Label>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setFrequency(7)} 
                            checked = {frequency === 7}/>{' '}Weekly</Label>
                        </FormGroup>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setFrequency(30)} 
                            checked = {frequency === 30}/>{' '}Monthly</Label>
                        </FormGroup>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setFrequency(180)} 
                            checked = {frequency === 180}/>{' '}Semi-Annually</Label>
                        </FormGroup>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setFrequency(365)} 
                            checked = {frequency === 365}/>{' '}Annually</Label>
                        </FormGroup>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setFrequency(1)} 
                            checked = {frequency !== 7 && frequency !== 30 && frequency !== 180 && frequency !== 365}/>{' '}Custom 
                            </Label>
                            {renderCustom}
                        </FormGroup>
                    </FormGroup>
                    <Button color = "primary" type = "submit" block>Add Maintenance Request</Button>
                </Form></ModalBody>
            </Modal>
        </div>
    );
}

export default AddNewMaintenance;