import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button} from "reactstrap";
import {formDate} from '../../config/dateDisplay';
import RemoveMaintenance from "./RemoveMaintenance";

function EditMaintenance({equipment, maintain, prevent, setPrevent}) {
    let pmItems = maintain.PM_Items.join("\n");
    const [machineID, setID] = useState(maintain.Machine_ID);
    const [date, setDate] = useState(formDate(maintain.Date_Scheduled));
    const [frequency, setFrequency] = useState(maintain.PM_Frequency);
    const [PMItems, setItems] = useState(pmItems);
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    const handleEdit = (event) => {
        event.preventDefault();
        let Equipment_ID;
        equipment.forEach((item, index) => {
            if(item.Machine_ID === machineID) {
                Equipment_ID = item._id;
            }
        });
        let tempArray = !Array.isArray(PMItems) ? PMItems.split("\n") : PMItems;
        let tempNum = typeof frequency === typeof "a string" ? parseInt(frequency) : frequency;
        const editedRequest = {
            Machine_ID : machineID,
            Equipment_ID, 
            Date_Scheduled : (new Date(date)).setDate(new Date(date).getDate() + 1), 
            PM_Frequency : tempNum,
            PM_Items : tempArray
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/maintenance/${maintain._id}`, {
            method : 'PATCH',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(editedRequest)
        }).then(response => response.json()).then(res => {
            let preventCopy = [...prevent];
            preventCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    preventCopy[index] = res.modifiedItem;
                }
            });
            setPrevent(preventCopy);
        }).then(() => toggle());
    }

    let renderCustom = (frequency !== 7 && frequency !== 30 && frequency !== 180 && frequency !== 365) ? 
            <FormGroup>
                <Label for = "">Number of Days</Label>
                <Input type = "number" min = {1} value = {frequency} required onChange = {({target}) => setFrequency(target.value)}/>
            </FormGroup> 
            : null;

    const displayEquipmentOptions = equipment.map((item, index) => {
        return (
            <option key = {index} value = {item.Machine_ID}>{item.Machine_ID}</option>
        )
    });

    return (
        <div className = "editmaintenance">
            <Button className = "details-btn" color = "primary" onClick = {toggle}> Edit</Button>
            <Modal isOpen = {modal} className = "modelform">
                <ModalHeader key = "addhead" toggle = {toggle}>Edit Maintenance Request</ModalHeader>
                <ModalBody><Form onSubmit = {handleEdit}>
                    <FormGroup>
                        <Label for = "machineID">Machine ID</Label>
                        <Input type = "select" placeholder = "Machine ID" id = "machineID" value = {machineID} 
                        required aria-required = "true" onChange = {({target}) => setID(target.value)}>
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
                    <Button color = "primary" type = "submit" block>Edit Maintenance Request</Button>
                    <RemoveMaintenance request = {maintain} prevent = {prevent} setPrevent = {setPrevent}/>
                </Form></ModalBody>
            </Modal>
        </div>
    );
}

export default EditMaintenance;