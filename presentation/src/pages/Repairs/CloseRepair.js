import React, {useState} from 'react';
import {Button, Modal, ModalHeader, ModalBody, Input, Form, FormGroup} from 'reactstrap';

/* functional component CloseRepair
*param repair: The specific repair to be closed
*param repairs: The full array of repairs, which will be edited once the repair is closed
*param setRepairs: A useState function that will update the value of repairs
*returns a button that opens a modal to close up a work repair*/
function CloseRepair({repair, repairs, setRepairs, equipment }) {
    const [report, setReport] = useState("");
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    //This function is run when the submit button inside the modal is pressed
    const handleSubmit = (event) => {
        event.preventDefault();
        //First we need to fetch the full history so we can edit the equipment's history
        fetch(`${process.env.REACT_APP_API_URL}/api/history`) 
        .then(response => response.json()).then(res => {
            let equipmentItem = equipment.find(element => element._id === repair.Equipment_ID); // Find the equipment item repaired
            let containsItem;
            if(equipmentItem) {
                res.forEach((item, index) => {   //captures the equipment data we need to update history
                    if(item.Equipment_ID === equipmentItem._id) {              //will be undefined (false) if the id is never found
                        containsItem = item;
                    } 
                });
            }
            if(containsItem) {  //if the right item is never found, this if statement will be false, preventing an app crash
                let Repairs_History = containsItem.Repairs_History; //grab the repairs history
                Repairs_History.push({  //add the latest repair closure to the end of the repair history array
                    Problem : repair.Problem,   //Initial description of the repair need
                    Desc : report,              //The description of the action taken to solve issue
                    Report_Date : repair.Date_Submitted,    //Date repair was first reported
                    Completed_Date : new Date() //Date repair was completed
                });
                let addedHistory = {    //Request object
                    Repairs_History //Send updated value of Repairs_History to server
                }   
                fetch(`${process.env.REACT_APP_API_URL}/api/history/${containsItem._id}`, {
                    method : 'PATCH',   //Send patch request to history api router
                    headers : {'Content-Type' : 'application/json'},    //Stucture of request is JSON
                    body: JSON.stringify(addedHistory)  //Send a string representation of the addedHistory object
                });
            }
        });
        //we also want to remove the repair from the repairs list
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {
            method : "DELETE"   //send delete request to repairs api router
        }).then(response => response.json()).then(res => {  //Convert server response to an object
            let repairsCopy = [...repairs]; //Copy the value of repairs array to properly change its state value
            repairsCopy = repairsCopy.filter(rep => rep._id !== res.deletedItem._id);   //Remove the completed repair from copy
            setRepairs(repairsCopy);    //use React hook to update state of repairs array
            toggle();   //close the form modal
        });
    }
    return (
        <>
            <Button className = "details-btn" color = "danger" onClick = {toggle}>Submit</Button>
            <Modal isOpen = {modal}>
                <ModalHeader toggle = {toggle}/>   {/*Included to add "X" close button at top */}
                <ModalBody>
                    <Form onSubmit = {handleSubmit}>
                        <FormGroup>
                            <Input type = "textarea" placeholder = "What did you do to fix the issue?" 
                            value = {report} onChange = {({target}) => setReport(target.value)} required/>
                            <Button color = "danger">Submit</Button>
                        </FormGroup>
                    </Form>
                </ModalBody>
            </Modal>
        </>
    )
}

export default CloseRepair;