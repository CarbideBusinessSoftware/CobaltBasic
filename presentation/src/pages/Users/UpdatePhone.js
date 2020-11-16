import React, {useState} from 'react';
import {Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";

/* function UpdatePhone
param user: A user object
param users: An array of all user objects
param setUsers: A useState function that allows us to change the value of the users array
UpdatePhone returns a button that opens up a modal form to edit the values of */
function UpdatePhone({user, users, setUsers, setCurrentUser}) {
    const [phone, setPhone] = useState(user.Phone);
    const [notification, setNotification] = useState(user.Notifications);
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const toggle = () => setModal(!modal); 

    const handleEdit = (event) => {
        event.preventDefault();
        setSpinner(true);
        const request = {Phone : phone, Notifications : notification};
        fetch(`${process.env.REACT_APP_API_URL}/api/users/priority/${user._id}`, {
            method: 'PATCH',
            headers: {'Content-type' : "application/json"},
            body: JSON.stringify(request)
        }).then(response => response.json()).then(res => {
            let usersCopy = [...users];
            let rightIndex;
            usersCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    usersCopy[index] = res.modifiedItem;
                    rightIndex = index;
                }
            });
            setUsers(usersCopy);
            if(setCurrentUser) {    //if setCurrentUser is defined (which it is defined when used to display info on a single user)
                let userCopy = usersCopy[rightIndex];   //get a copy of the single user to update that value
                delete userCopy.Password;   //Limit access of user passwords, even when encrypted
                setCurrentUser(userCopy);   //Update the current user object to reflect the phone number changes
            }
        }).then(() => {
            setSpinner(false);
            toggle();
        });
    }

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;

    return (
        <>
            <Button className = "details-btn" color = "primary" onClick = {toggle}>Update Phone Notifications</Button>
            <Modal isOpen = {modal} className = "modalform" toggle = {toggle}>
                <ModalHeader toggle = {toggle}>Update Phone Number and Notifications</ModalHeader>
                <ModalBody>
                    <Form onSubmit = {handleEdit}>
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
                        <FormGroup>
                            <Button color = "primary" type = "submit" block>Update</Button>
                        </FormGroup>
                        <FormGroup>{displaySpinner}</FormGroup>
                    </Form>
                </ModalBody>
            </Modal>
        </>
    )
}

export default UpdatePhone;