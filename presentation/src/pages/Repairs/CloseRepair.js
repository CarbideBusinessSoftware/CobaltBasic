import React, {useState} from 'react';
import {Button, Modal, ModalHeader, ModalBody, Input, Form, FormGroup} from 'reactstrap';

/* functional component CloseRepair
*param repair: The specific repair to be closed
*param setCurrentRepair: A useState function that will update the selected repair to display in the progress bar
*param repairs: The full array of repairs, which will be edited once the repair is closed
*param setRepairs: A useState function that will update the value of repairs
*returns a button that opens a modal to close up a work repair*/
function CloseRepair({repair, setCurrentRepair, repairs, setRepairs, equipment }) {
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
            if(containsItem) {
                let Repairs_History = containsItem.Repairs_History;
                Repairs_History.push({  //edit the history of that equipment item
                    Problem : repair.Problem,
                    Desc : report,
                    Report_Date : repair.Date_Submitted,
                    Completed_Date : new Date()
                });
                let addedHistory = {
                    Repairs_History
                }   
                fetch(`${process.env.REACT_APP_API_URL}/api/history/${containsItem._id}`, {
                    method : 'PATCH',   //Editing
                    headers : {'Content-Type' : 'application/json'},
                    body: JSON.stringify(addedHistory)
                });
            }
        });
        //we also want to remove the repair from the repairs list
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {
            method : "DELETE"
        }).then(response => response.json()).then(res => {
            let repairsCopy = [...repairs];
            repairsCopy = repairsCopy.filter(rep => rep._id !== res.deletedItem._id);
            setRepairs(repairsCopy);
            toggle();
            setCurrentRepair(); //clears progress bar so closed order doesn't persist.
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