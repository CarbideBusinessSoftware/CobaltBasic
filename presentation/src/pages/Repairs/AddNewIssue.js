import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";

/* functional component AddNewIssue
*param equipment: An array of all equipment items.
*param repairs: An array of all active repairs.
*param setRepairs: a useState function to edit the repairs parameter.
*param startUpOpen: a boolean to tell the component whether to auto open or not. Used on home page, not on repairs page. Will be undefined for repairs page
*param setRepairToggle: a toggle function that changes startUpOpen above. Used to close auto opening form on home page. Will be undefined for repairs page
 returns a button that opens a modal containing a form to add a new repair request*/
function AddNewIssue({equipment, repairs, setRepairs, startUpOpen, setRepairToggle}) {
    const [machineID, setID] = useState("");        //Used to capture values in form
    const [problem, setProblem] = useState("");     //  ''
    const [submitter, setSubmitter] = useState(""); //  ''
    const [priority, setPriority] = useState(1);    //Used to capture value in form. Represented in form by 
    const [modal, setModal] = useState(false);      //a boolean to tell the component to be open. Used on repairs page, not on home page.
    const [spinner, setSpinner] = useState(false);  //a boolean that controls whether the loading spinner should be on or off.
    const toggle = () => setModal(!modal);          //allows us to pass setModal to the modal for proper toggling.

    const closeForm = () => {   //helper function that closes the modal and clears form values.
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
    /* function handleSubmit
    *param event: captures the action of pressing the button. Used to prevent the default occurance when a button is clicked.
    This function sends a new repair request to the backend. If successful, the form will close and the list of repairs will be
    updated on the frontend as well as the backend.
    */
    const handleSubmit = (event) => {
        event.preventDefault();
        setSpinner(true);   //Start animating the spinner.
        let equipPriority;
        let Equipment_ID;
        equipment.forEach((item, index) => {    //Searches through the equipment array to find the right id and priority level
            if(item.Machine_ID === machineID) { //of the appropriate equipment item.
                equipPriority = item.Priority;
                Equipment_ID = item._id;
            }
        });
        const addedRequest = {          //JSON structured request to send to the server.
            Machine_ID : machineID,     //The user generated id of an equipment item.            
            Equipment_ID,               //The mongodb generated id of the same equipment item.
            Date_Submitted : new Date(), 
            Problem : problem,
            Submitter : submitter,
            Machine_Priority : equipPriority,   //Keeps track of the equipment priority since it is mutable by the user
            Priority : priority + equipPriority,//The total priority of a repair. Severity of the issue + priority of the machine
            Progress : []                       //A place to keep track of progress on the repair. Viewed and edited in the Progress bar.
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs`, {
            method : 'POST',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(addedRequest)  //Sending the JSON structured item defined above
        }).then(response => response.json()).then(res => {  //Take the response from the server to add the new repair to the front end
            let repairsCopy = [...repairs]; //I need to make a copy by value first.
            repairsCopy.push(res.insertedItem); //Add the new repair to the end of the copy of the list.
            repairsCopy = repairsCopy.sort((a, b) => b.Priority - a.Priority);  //Sorts the order of repairs by highest Priority
            setRepairs(repairsCopy);    //Set the repairs array to the value of the changed copy. Required to allow the component to re-render.
        }).then(() => closeForm());
    }
    //displayEquipmentOptions generates each equipment item option for the drop-down menu
    const displayEquipmentOptions = equipment.map((item, index) => {
        return (
            <option key = {index} value = {item.Machine_ID}>{item.Machine_ID}</option>
        )
    });

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;   //if spinner is true, then display a blue spinner, nothing otherwise
    //if the setRepairToggle property is defined, return a modal that begins open and no button.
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
    } else {    //if setRepairToggle is not defined, then return a modal that starts closed as well as a button that can open it
        return(
            <div className = "addrepair">
                <Button color = "primary" onClick = {toggle} block>Add New Repair Request</Button>
                <Modal isOpen = {modal} className = "modelform" toggle = {toggle}>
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
}

export default AddNewIssue;