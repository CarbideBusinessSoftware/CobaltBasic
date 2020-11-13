import React, {useState} from "react";
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";

function UpdateAuthority({user, users, setUsers}) {
    const [priority, setPriority] = useState(user.Priority);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const toggle = () => setModal(!modal);

    const handleEdit = (event) => {
        event.preventDefault();
        setSpinner(true);
        const request = {Priority : priority};
        fetch(`${process.env.REACT_APP_API_URL}/api/users/priority/${user._id}`, {
            method : 'PATCH',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(request)
        }).then(response => response.json()).then(res => {
            let usersCopy = [...users];
            usersCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    usersCopy[index] = res.modifiedItem;
                }
            });
            setUsers(usersCopy);
        }).then(() => {
            setSpinner(false);
            toggle();
        }); 
    }

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;

    return (
        <div className = "updateauthority">
            <Button className = "details-btn" color = "primary" onClick = {toggle}>Update Authority</Button>
            <Modal isOpen = {modal} className = "modelform">
                <ModalHeader key = "edithead" toggle = {toggle}>Update Authority</ModalHeader>
                <ModalBody><Form onSubmit = {handleEdit}>
                    <FormGroup tag = "fieldset"><Label>Admin Privileges</Label>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setPriority(1)}/>{' '}Yes</Label>
                        </FormGroup>
                        <FormGroup check><Label check>
                            <Input type = "radio" name = "radio1" required onChange = {() => setPriority(0)}/>{' '}No</Label>
                        </FormGroup>
                    </FormGroup>
                    <FormGroup><Button color = "primary" type = "submit" block>Update</Button></FormGroup>
                    <FormGroup>{displaySpinner}</FormGroup>
                </Form></ModalBody>
            </Modal>
        </div>
    )
}

export default UpdateAuthority;