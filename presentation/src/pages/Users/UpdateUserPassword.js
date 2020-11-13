import React, {useState} from "react";
import {Alert, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";

function UpdateUserPassword({user, users, setUsers}) {
    const [password, setPassword] = useState("");
    const [passwordConfirm, setConfirm] = useState("");
    const [alert, setAlert] = useState(false);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const toggle = () => setModal(!modal);
    const onDismiss = () => setAlert(false);

    const handleEdit = (event) => {
        event.preventDefault();
        if(password === passwordConfirm) {
            setSpinner(true);
            setAlert(false);
            const passwordRequest = {Password : password}; 
            fetch(`${process.env.REACT_APP_API_URL}/api/users/password/${user._id}`, {
                method : 'PATCH',
                headers : {'Content-Type' : 'application/json'},
                body: JSON.stringify(passwordRequest)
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
        } else {
            setAlert(true);
        }
    }

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;

    return (
        <div className = "editpassword">
            <Button className = "details-btn" color = "primary" onClick = {toggle}> Update Password</Button>
            <Modal isOpen = {modal} className = "modelform">
                <ModalHeader key = "addhead" toggle = {toggle}>Update Password</ModalHeader>
                <ModalBody><Form onSubmit = {handleEdit}>
                    <FormGroup>
                        <Label for = "password">Password</Label>
                        <Input type = "password" placeholder = "Password" id = "password"
                            value = {password} required onChange = {({target}) => setPassword(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "passwordconfirm">Password Confirmation</Label>
                        <Input type = "password" placeholder = "Password Confirmation" id = "password"
                            value = {passwordConfirm} required onChange = {({target}) => setConfirm(target.value)}/>
                    </FormGroup>
                    <Alert color = "warning" isOpen = {alert} toggle = {onDismiss}>
                        Passwords need to match!
                    </Alert>
                    <FormGroup><Button color = "primary" type = "submit" block>Update Password</Button></FormGroup>
                    <FormGroup>{displaySpinner}</FormGroup>
                </Form></ModalBody>
            </Modal>
        </div>
    )
}

export default UpdateUserPassword;