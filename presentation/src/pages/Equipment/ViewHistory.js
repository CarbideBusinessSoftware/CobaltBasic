import React, {useEffect, useCallback, useState} from "react";
import {Modal, ModalHeader, ModalBody, Button, ListGroup, ListGroupItem} from "reactstrap";
import {displayDate} from "../../config/dateDisplay";

function ViewHistory({equipmentItem}) {
    const [repairsHistory, setRepairsHistory] = useState();
    const [PMHistory, setPMHistory] = useState();
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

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
    
    const handleClick = () => {
        toggle();
        getHistoryItem();
    }

    let displayRepairsHistory;

    if(repairsHistory) {
        displayRepairsHistory = repairsHistory.map((item, index) => {
            return (
                <ListGroupItem key = {index}>
                    {displayDate(item.Report_Date)} 
                    <div>Issue: {item.Problem}</div>
                    <div>Resolved by: {item.Desc}</div>
                </ListGroupItem>
            )
        });
    }
    let displayPMHistory;

    if(PMHistory) {
        displayPMHistory = PMHistory.map((item, index) => {
            return (
                <ListGroupItem key = {index}>{item}</ListGroupItem>
            )
        });
    }

    return (
        <>
            <Button onClick = {handleClick}>View History</Button>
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