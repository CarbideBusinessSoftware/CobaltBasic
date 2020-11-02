import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";
import DeleteRepair from './DeleteRepair';

function EditIssue({equipment, issue, repairs, setRepairs, currentRepair, setCurrentRepair}) {
    const [machineID, setID] = useState(issue.Machine_ID);
    const [problem, setProblem] = useState(issue.Problem);
    const [submitter, setSubmitter] = useState(issue.Submitter);
    const [priority, setPriority] = useState(issue.Priority - issue.Machine_Priority);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const toggle = () => setModal(!modal);

    const handleEdit = (event) => {
        event.preventDefault();
        setSpinner(true);
        let equipPriority;
        let Equipment_ID;
        equipment.forEach((item, index) => {
            if(item.Machine_ID === machineID) {
                equipPriority = item.Priority;
                Equipment_ID = item._id;
            }
        });
        const editedRequest = {
            Machine_ID : machineID,
            Equipment_ID, 
            Problem : problem,
            Submitter : submitter,
            Machine_Priority : equipPriority,
            Priority : priority + equipPriority,
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${issue._id}`, {
            method : 'PATCH',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(editedRequest)
        }).then(response => response.json()).then(res => {
            let repairsCopy = [...repairs];
            repairsCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    repairsCopy[index] = res.modifiedItem;
                }
            });
            setRepairs(repairsCopy);
            if(currentRepair) {
                if(currentRepair._id === issue._id) {
                    setCurrentRepair(res.modifiedItem);
                }
            }
            setSpinner(false);
        }).then(() => toggle());
    }

    const displayEquipmentOptions = equipment.map((item, index) => {
        return (
            <option key = {index} value = {item.Machine_ID}>{item.Machine_ID}</option>
        )
    });

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;

    return (
        <div className = "editrepair">
            <Button color = "primary" onClick = {toggle} block> Edit</Button>
            <Modal isOpen = {modal} className = "modelform">
                <ModalHeader key = "addhead" toggle = {toggle}>Edit Repair Request</ModalHeader>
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
                        <Label for = "problem">Problem description</Label>
                        <Input type = "textarea" placeholder = "Problem" id = "problem" 
                            value = {problem} required onChange = {({target}) => setProblem(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "submitter">Submitted by</Label>
                        <Input type = "text" placeholder = "Submitted by" id = "submitter" 
                            value = {submitter} required onChange = {({target}) => setSubmitter(target.value)}/>
                    </FormGroup>
                    <Label>Issue Severity</Label>
                    <FormGroup>
                        <FormGroup check inline><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setPriority(1)}
                            checked = {priority === 1}/>{' '}Low</Label>
                        </FormGroup>
                        <FormGroup check inline><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setPriority(2)}
                            checked = {priority === 2}/>{' '}Mid</Label>
                        </FormGroup>
                        <FormGroup check inline><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setPriority(3)}
                            checked = {priority === 3}/>{' '}High</Label>
                        </FormGroup>
                    </FormGroup>
                    <FormGroup><Button color = "primary" type = "submit" block>Edit Repair Request</Button></FormGroup>
                    <FormGroup><DeleteRepair repair = {issue} repairs = {repairs} setRepairs = {setRepairs} toggle = {toggle}/></FormGroup>
                    <FormGroup>{displaySpinner}</FormGroup>
                </Form></ModalBody>
            </Modal>
        </div>
    );
}

export default EditIssue;