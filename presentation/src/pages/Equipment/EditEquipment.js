import React, {useState} from 'react';
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button} from "reactstrap";
import "../../stylesheets/form.css";

function EditEquipment({equipment, equipmentList, setEquipment}) {
    const [machineID, setID] = useState(equipment.Machine_ID);
    const [serial, setSerial] = useState(equipment.Serial_Number);
    const [manufacturer, setManufacturer] = useState(equipment.Manufacturer);
    const [modelNum, setModelNum] = useState(equipment.Model_Number);
    const [priority, setPriority] = useState(equipment.Priority);
    const [machineType, setMachineType] = useState(equipment.Machine_Type);
    const [location, setLocation] = useState(equipment.Location);
    const [companyID, setCompanyID] = useState(equipment.Company_ID);
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    const handleEdit = (event) => {
        event.preventDefault();
        const editedRequest = {
            Machine_ID : machineID,
            Serial_Number : serial,
            Manufacturer : manufacturer,
            Model_Number : modelNum,
            Priority : priority,
            Machine_Type : machineType,
            Location : location,
            Company_ID : companyID
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/equipment/${equipment._id}`, {
            method : 'PATCH',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(editedRequest)
        }).then(response => response.json()).then(res => {
            let equipmentCopy = [...equipmentList];
            equipmentCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    equipmentCopy[index] = res.modifiedItem;
                }
            });
            setEquipment(equipmentCopy);
        }).then(() => toggle());
    }
    return (
    <div className = "editequipment">
        <Button className = "details-btn" color = "primary" onClick = {toggle}>Edit</Button>
        <Modal isOpen = {modal} className = "modelform" toggle = {toggle}>
        <ModalHeader key = "addhead" toggle = {toggle}>Edit Equipment</ModalHeader>
                <ModalBody><Form onSubmit = {handleEdit}>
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
                    <Button color = "primary" type = "submit" block>Edit Equipment</Button>
                </Form></ModalBody>
        </Modal>
    </div>
    )
}

export default EditEquipment