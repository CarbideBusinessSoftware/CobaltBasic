import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";

function AddNewIssue({equipment, repairs, setRepairs, startUpOpen, setRepairToggle}) {
    const [machineID, setID] = useState("");
    const [problem, setProblem] = useState("");
    const [submitter, setSubmitter] = useState("");
    const [priority, setPriority] = useState(1);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const [radio, setRadio] = useState("low");
    const toggle = () => setModal(!modal);

    const closeForm = () => {
        setID("");
        setProblem("");
        setSubmitter("");
        setPriority(1);
        if(setRepairToggle) {
            setRepairToggle();
        } else {
            toggle();
        }
        setSpinner(false);
    }

    const handleSubmit = (event) => {
        setSpinner(true);
        let equipPriority;
        let Equipment_ID;
        equipment.forEach((item, index) => {
            if(item.Machine_ID === machineID) {
                equipPriority = item.Priority;
                Equipment_ID = item._id;
            }
        });
        event.preventDefault();
        const addedRequest = {
            Machine_ID : machineID, 
            Equipment_ID,
            Date_Submitted : new Date(), 
            Problem : problem,
            Submitter : submitter,
            Machine_Priority : equipPriority,
            Priority : priority + equipPriority,
            Progress : []
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs`, {
            method : 'POST',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(addedRequest)
        }).then(response => response.json()).then(res => {
            let repairsCopy = [...repairs];
            repairsCopy.push(res.insertedItem);
            repairsCopy = repairsCopy.sort((a, b) => b.Priority - a.Priority);
            setRepairs(repairsCopy);
        }).then(() => closeForm());
    }

    const displayEquipmentOptions = equipment.map((item, index) => {
        return (
            <option key = {index} value = {item.Machine_ID}>{item.Machine_ID}</option>
        )
    });

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;
    if(setRepairToggle) {
        return (
            <Modal isOpen = {startUpOpen} className = "modelform" toggle = {setRepairToggle}>
                <ModalHeader key = "addhead" toggle = {setRepairToggle}>Add New Repair Request</ModalHeader>
                <ModalBody><Form onSubmit = {handleSubmit}>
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
                    <FormGroup><Button color = "primary" type = "submit" block>Add Repair Request</Button></FormGroup>
                    <FormGroup>{displaySpinner}</FormGroup>
                </Form></ModalBody>
            </Modal>
        )
    } else {

    }
    return(
        <div className = "addrepair">
            <Button color = "primary" onClick = {toggle} block>Add New Repair Request</Button>
            <Modal isOpen = {modal} className = "modelform">
                <ModalHeader key = "addhead" toggle = {toggle}>Add New Repair Request</ModalHeader>
                <ModalBody><Form onSubmit = {handleSubmit}>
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
                    <FormGroup><Button color = "primary" type = "submit" block>Add Repair Request</Button></FormGroup>
                    <FormGroup>{displaySpinner}</FormGroup>
                </Form></ModalBody>
            </Modal>
        </div>
    );
}

export default AddNewIssue;