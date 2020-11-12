import React, {useState} from 'react';
import {Modal, ModalHeader, ModalBody, Button, ListGroup, ListGroupItem} from 'reactstrap';

function ViewTasks({PMSet}) {
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    let tableData = PMSet.map((action, index) => {
        return (
            <ListGroupItem key = {index}>
                {action}
            </ListGroupItem>
        )
    });

    return (
        <>
            <Button className = "details-btn" color = "primary" onClick = {toggle}>View Tasks</Button>
            <Modal isOpen = {modal} toggle = {toggle}>
                <ModalHeader toggle = {toggle}>Tasks for {PMSet.Machine_ID}</ModalHeader>
                <ModalBody>
                    <ListGroup>
                        {tableData}
                    </ListGroup>
                </ModalBody>
            </Modal>
        </>
    )
}

export default ViewTasks;