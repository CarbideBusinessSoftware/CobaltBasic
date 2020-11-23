import React, {useState} from "react";
import {Alert, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";

function AddNewUser({users, setUsers, widget}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setConfirm] = useState("");
    const [priority, setPriority] = useState(0);
    const [phone, setPhone] = useState("");
    const [notification, setNotification] = useState(false);
    const [alert, setAlert] = useState(false);
    const [alert2, setAlert2] = useState(false);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const [alertSuccess, setAlertSuccess] = useState(false);
    const [alertMsg, setAlertMsg] = useState("");
    const toggle = () => setModal(!modal);
    const onDismiss = () => setAlert(false);
    const onDismiss2 = () => setAlert2(false);
    const onDismiss3 = () => setAlertSuccess(false);

    const closeForm = () => {
        setUsername("");
        setPassword("");
        setConfirm("");
        setPriority(0);
        setAlert(false);
        setAlert2(false);
        setSpinner(false);
        toggle();
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        let usernameExists = false;
        users.forEach((item) => {
            if(item.Username === username) {
                usernameExists = true;
            }
        });
        if(password !== passwordConfirm && usernameExists) {
            setAlert(true);
            setAlert2(true);
        } else if(password !== passwordConfirm) { 
            setAlert(true);
            setAlert2(false);
        } else if(usernameExists) {
            setAlert(false);
            setAlert2(true);
        } else {
            setSpinner(true);
            setAlert(false);
            setAlert2(false);
            const newUser = {
                Username : username,
                Password : password,
                Priority : priority,
                Phone : phone,
                Notifications : notification
            }
            fetch(`${process.env.REACT_APP_API_URL}/api/users/register`, {
                method : "POST",
                headers : {'Content-Type' : 'application/json'},
                body: JSON.stringify(newUser)
            }).then(response => response.json()).then(res => {
                let usersCopy = [...users];
                usersCopy.push(res.insertedItem);
                setUsers(usersCopy);
                setAlertSuccess(true);
                setAlertMsg(res.insertedItem.Username);
            }).then(() => closeForm());
        }
    }

    let renderButton = widget ? 
        <Button className = "widget-button m-0" color = "primary" onClick = {toggle} block>Add New User</Button>
        : <Button color = "primary" onClick = {toggle} block>Add New User</Button>;

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;

    return (
        <div>
            {renderButton}
            <Modal isOpen = {modal} className = "modelform" toggle = {toggle}>
                <ModalHeader key = "addhead" toggle = {toggle}>Add New User</ModalHeader>
                <ModalBody><Form onSubmit = {handleSubmit}>
                    <FormGroup>
                        <Label for = "username">Username</Label>
                        <Input type = "username" placeholder = "Username" id = "username"
                            value = {username} required onChange = {({target}) => setUsername(target.value)}/>
                    </FormGroup>
                    <Alert color = "warning" isOpen = {alert2} toggle = {onDismiss2}>
                        Username already taken. Please choose another.
                    </Alert>
                    <FormGroup>
                        <Label for = "password">Password</Label>
                        <Input type = "password" placeholder = "Password" id = "password"
                            value = {password} required onChange = {({target}) => setPassword(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "passwordconfirm">Password Confirmation</Label>
                        <Input type = "password" placeholder = "Password Confirmation" id = "password-confirm"
                            value = {passwordConfirm} required onChange = {({target}) => setConfirm(target.value)}/>
                    </FormGroup>
                    <Alert color = "warning" isOpen = {alert} toggle = {onDismiss}>
                        Passwords need to match!
                    </Alert>
                    <FormGroup>
                        <Label for = "phone">Phone Number</Label>
                        <Input type = "tel" placeholder = "Phone Number" id = "phone" value = {phone}
                        pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" onChange = {({target}) => setPhone(target.value)}/>
                    </FormGroup>
                    <FormGroup tag = "fieldset"><Label>Text Notifications</Label>
                        <FormGroup check>
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setNotification(true)} 
                                    checked = {notification}/>
                                Yes
                            </Label>
                        </FormGroup>
                        <FormGroup check>
                            <Label check>
                                <Input type = "radio" name = "radio1" required onChange = {() => setNotification(false)} 
                                    checked = {!notification}/>
                                No
                            </Label>
                        </FormGroup>
                    </FormGroup>
                    <FormGroup tag = "fieldset"><Label>Admin Privileges</Label>
                        <FormGroup check>
                            <Label check>
                                <Input type = "radio" name = "radio2" required onChange = {() => setPriority(1)} 
                                    checked = {priority === 1}/>
                                Yes
                            </Label>
                        </FormGroup>
                        <FormGroup check>
                            <Label check>
                                <Input type = "radio" name = "radio2" required onChange = {() => setPriority(0)} 
                                checked = {priority === 0}/>
                                No
                            </Label>
                        </FormGroup>
                    </FormGroup>
                    <FormGroup><Button color = "primary" type = "submit" block>Add User</Button></FormGroup>
                    <FormGroup>{displaySpinner}</FormGroup>
                </Form></ModalBody>
            </Modal>
            <Alert color = "info" isOpen = {alertSuccess} toggle = {onDismiss3}>
                New User with Username: {alertMsg} has been added.
            </Alert>
        </div>
    )
}

export default AddNewUser;