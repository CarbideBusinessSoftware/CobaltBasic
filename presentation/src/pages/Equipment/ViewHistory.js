import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Button, ListGroup, ListGroupItem} from "reactstrap";
import {displayDate} from "../../config/dateDisplay";
/* Functional component ViewHistory
param equipmentItem: An object describing the equipment we are viewing the history of. 
We use the equipment object's Mongo ID to fetch the right history. 
Returns a button that when clicked, opens a modal displaying the equipment's history.*/
function ViewHistory({equipmentItem}) {
    const [repairsHistory, setRepairsHistory] = useState(); //Where to store the equipment's repair history
    const [PMHistory, setPMHistory] = useState();   //Where to store the equipment's preventative maintenance
    const [modal, setModal] = useState(false);  //Boolean to keep track of whether the modal should be open or closed
    const toggle = () => setModal(!modal);      //Function we can pass on to the modal to open and close
    //Function getHistoryItem: Fetches full history and assigns each type of history to the appropriate React useState
    const getHistoryItem = () => {
        fetch(`${process.env.REACT_APP_API_URL}/api/history/${equipmentItem._id}`)
        .then(response => response.json()).then(historyItem => {
            console.log(historyItem[0]);
            if(historyItem[0]) {
                setRepairsHistory(historyItem[0].Repairs_History);
                setPMHistory(historyItem[0].PM_History);
            }   
        });
    };
    //Function handleClick: When the button is clicked, open the modal and fetch the history
    const handleClick = () => {
        toggle();   //Open Modal
        getHistoryItem();   //Fetch data
    }

    let displayRepairsHistory;  //If repairsHistory is undefined, this is an empty component

    if(repairsHistory) {    //If there is a repairs history
        displayRepairsHistory = repairsHistory.map((item, index) => {   //list it out
            return (
                <ListGroupItem key = {index}>
                    <div>{displayDate(item.Report_Date)} - {displayDate(item.Completed_Date)}</div>
                    <div>Issue: {item.Problem}</div>
                    <div>Resolved by: {item.Desc}</div>
                </ListGroupItem>
            )
        });
    }
    let displayPMHistory;   //If PMHistory is undefined, this is an empty component

    if(PMHistory) { //If there is a PM history
        displayPMHistory = PMHistory.map((item, index) => { //list it out
            return (
                <ListGroupItem key = {index}>{item}</ListGroupItem>
            )
        });
    }

    return (
        <>
            <Button className = "details-btn" onClick = {handleClick}>View History</Button>
            <Modal isOpen = {modal} toggle = {toggle}>
                <ModalHeader toggle = {toggle}>History of {equipmentItem.Machine_ID}</ModalHeader>
                <ModalBody>
                    <ListGroup>
                        {displayRepairsHistory}
                        {displayPMHistory}
                    </ListGroup>
                </ModalBody>
            </Modal>
        </>
    )
}

export default ViewHistory;