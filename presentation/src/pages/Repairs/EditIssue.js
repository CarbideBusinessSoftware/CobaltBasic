import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";
import DeleteRepair from './DeleteRepair';
import "../../stylesheets/form.css";

/* functional component EditIssue 
*param equipment: an array of all equipment items.
*param issue: the repair to edit.
*param repairs: an array of all repairs.
*param setRepairs: a useState function to edit the repairs param.
*returns a button that opens a modal form to edit a specific repair.
*/
function EditIssue({equipment, issue, repairs, setRepairs}) {
    const [machineID, setID] = useState(issue.Machine_ID);
    const [problem, setProblem] = useState(issue.Problem);
    const [submitter, setSubmitter] = useState(issue.Submitter);
    const [priority, setPriority] = useState(issue.Priority);
    const [modal, setModal] = useState(false);  //Controls when the modal is opened or closed
    const [spinner, setSpinner] = useState(false);  //Controls when the spinning animation is displayed
    const toggle = () => setModal(!modal);      //Allows us to pass setModal to the Modal reactstrap component
    //Handles completion of modal form to edit repair
    const handleEdit = (event) => {
        event.preventDefault(); //Prevents button default action when clicked.
        setSpinner(true);       //Turn on spinner animation
        let Equipment_ID;
        equipment.forEach((item, index) => {    //Searches equipment array to get up-to-date equipment id
            if(item.Machine_ID === machineID) { //This is critical if the user edits the equipment item the repair should be for.
                Equipment_ID = item._id;
            }
        });
        const editedRequest = {     //JSON object to send to server for edit request
            Machine_ID : machineID, //the user created name for a piece of equipment the repair is for
            Equipment_ID,           //the Mongo ObjectID associated with the equipment the repair is on
            Problem : problem,      //a description of the damages or issues the item has
            Submitter : submitter,  //the user who submitted the request
            Priority : priority     //the level of severity the repair has. 1 for low and 5 for high.
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${issue._id}`, {
            method : 'PATCH',   //send the repairs api a patch request
            headers : {'Content-Type' : 'application/json'},    //tell the server to expect a JSON object
            body: JSON.stringify(editedRequest) //Stringify the JSON object request
        }).then(response => response.json()).then(res => {  //Restore the server's response into an object we can read
            let repairsCopy = [...repairs]; //Copy the repairs array
            repairsCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) { //Search for the changed repair
                    repairsCopy[index] = res.modifiedItem;  //Update the value for the changed repair
                }
            });
            setRepairs(repairsCopy);    //Update the repairs array using the adjusted copy. Frontend now matches backend.
            setSpinner(false);  //End spinner animation
        }).then(() => toggle());    //Close Modal
    }

    const displayEquipmentOptions = equipment.map((item, index) => {    //Generates each option in the drop down menu for equipment item needing repair.
        return (
            <option key = {index} value = {item.Machine_ID}>{item.Machine_ID}</option>
        )
    });

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;   //If spinner is true, display a spinner. If false, display nothing.

    return (
        <div className = "editrepair">
            <Button className = "details-btn" color = "primary" onClick = {toggle}> Edit</Button>
            <Modal isOpen = {modal} className = "modelform" toggle = {toggle}>
                <ModalHeader key = "addhead" toggle = {toggle}>Edit Repair Request</ModalHeader>
                <ModalBody>
                    <Form onSubmit = {handleEdit}>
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
                            <Button color = "primary" type = "submit" block>Edit Repair Request</Button>
                        </FormGroup>
                        <FormGroup>
                            <DeleteRepair repair = {issue} repairs = {repairs} setRepairs = {setRepairs} toggle = {toggle}/>
                        </FormGroup>
                        <FormGroup>{displaySpinner}</FormGroup>
                    </Form>
                </ModalBody>
            </Modal>
        </div>
    );
}

export default EditIssue;