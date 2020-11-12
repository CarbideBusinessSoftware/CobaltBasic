import React, {useState} from 'react';
import {Alert, Table, Modal, ModalHeader, ModalBody, Button, Input} from 'reactstrap';
import {displayDate} from "../../config/dateDisplay";

function CloseMaintenance({request, prevent, setPrevent, listLength, equipment}) {
    let checkedArray = new Array(listLength).fill(false);
    const [checked, setChecked] = useState(checkedArray);
    const [checkAllBoxes, setAllBoxes] = useState(false);
    const [modal, setModal] = useState(false);
    const [alert, setAlert] = useState(false);
    const toggle = () => setModal(!modal);
    const onDismiss = () => setAlert(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        let allChecked = true;
        checked.forEach((item, index) => {      //Making sure all boxes are checked before submission
            if(item === false) allChecked = false;
        });
        if(!allChecked) {                       //If any of the boxes are unchecked
            setAlert(true);                     //Alarm the user to check all boxes
        } else {                                //If all boxes are checked, proceed with submission
            setAlert(false);
            fetch(`${process.env.REACT_APP_API_URL}/api/history`)
            .then(response => response.json()).then(res => {
                let equipmentItem = equipment.find(element => element.Machine_ID === request.Machine_ID); // Find the equipment item checked off
                let containsItem;
                if(equipmentItem) { //If the right equipment item was found
                    res.forEach((item, index) => {   //captures the equipment data we need to update history
                        if(item.Equipment_ID === equipmentItem._id) {              //will be undefined (false) if the id is never found
                            containsItem = item;
                        } 
                    });
                }
                if(containsItem) {      //Prevents an attempt to write a history if the Machine_ID isn't found
                    let PM_History = containsItem.PM_History;
                    let frequency = request.PM_Frequency === 1 ? "daily PM" : 
                        request.PM_Frequency === 7 ? "weekly PM" : 
                        request.PM_Frequency === 30 ? "monthly PM" :
                        request.PM_Frequency === 180 ? "semi-annually PM" :
                        request.PM_Frequency === 365 ? "yearly PM" :
                        `PM with frequency of ${request.PM_Frequency} days`;
                    PM_History.push(`${request.Machine_ID}'s ${frequency} completed on ${displayDate(new Date())}.`);
                    let addedHistory = {
                        PM_History
                    }   //edit the history of that equipment item
                    fetch(`${process.env.REACT_APP_API_URL}/api/history/${containsItem._id}`, {
                        method : 'PATCH',   //Editing
                        headers : {'Content-Type' : 'application/json'},
                        body: JSON.stringify(addedHistory)
                    });
                }
            });
            let newDate = new Date(request.Date_Scheduled); //Make new date by capturing the original date
            newDate.setDate(newDate.getDate() + request.PM_Frequency);  //then adding the number of days in frequency
            const editedDate = {
                Date_Scheduled : newDate
            }
            fetch(`${process.env.REACT_APP_API_URL}/api/maintenance/${request._id}`, {  //Updates the PM with the new date
                method : "PATCH",
                headers : {'Content-Type' : 'application/json'},
                body: JSON.stringify(editedDate)
            }).then(response => response.json()).then(res => {
                let preventCopy = [...prevent];
                preventCopy.forEach((item, index) => {
                    if(item._id === res.modifiedItem._id) { 
                        preventCopy[index] = res.modifiedItem; //Update that value in React State's copy
                    }
                });
                preventCopy = preventCopy.sort((a, b) => {      //Re-sort by date 
                    return new Date(a.Date_Scheduled) - new Date(b.Date_Scheduled);
                });
                setPrevent(preventCopy);                        //Changes state of PM full list to match changes
                toggle();                                       //
                setChecked(checkedArray);
                setAllBoxes(false);
            });
        }  
    }

    let tableHead = <thead><tr>
        <th>Action</th>
        <th>Checkoff</th>
    </tr></thead>

    let tableData = request.PM_Items.map((action, index) => {
        const checkBoxToggle = () => {
            let checkedCopy = [...checked];
            checkedCopy[index] = !checkedCopy[index];
            setChecked(checkedCopy);
        }
        return (
            <tr key = {index}>
                <td>{action}</td>
                <td>
                    <Input key = {index} type = "checkbox" checked = {checked[index] || false} onChange = {checkBoxToggle}/>
                </td>
            </tr>
        )
    });

    const checkAll = () => {
        let checkedCopy = [...checked];
        checkedCopy.fill(!checkAllBoxes);
        setAllBoxes(!checkAllBoxes);
        setChecked(checkedCopy);
    }

    let displayFrequency = request.PM_Frequency === 7 ? "Weekly" :
        request.PM_Frequency === 30 ? "Monthly" :
        request.PM_Frequency === 180 ? "Semi-Annually" :
        request.PM_Frequency === 365 ? "Annually" :
        `${request.PM_Frequency} days`
    
    return (
        <>
            <Button className = "details-btn" color = "danger" onClick = {toggle}>Close</Button>
            <Modal isOpen = {modal} toggle = {toggle}>
                <ModalHeader toggle = {toggle}>Tasks for {request.Machine_ID}: {displayFrequency}</ModalHeader>
                <ModalBody>
                    <Table>
                        {tableHead}
                        <tbody>
                            <tr>
                                <td>Select All</td>
                                <td><Input type = "checkbox" checked = {checkAllBoxes} onChange = {checkAll}/></td>
                            </tr>
                        {tableData}
                        </tbody>
                    </Table>
                    <Button color = "danger" onClick = {handleSubmit}>Submit</Button>
                    <Alert color = "warning" isOpen = {alert} toggle = {onDismiss}>All actions must be checked off before submission!</Alert>
                </ModalBody>
            </Modal>
        </>
    )
}

export default CloseMaintenance;