import React, {useState} from 'react';
import {Alert, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input, Button, Spinner} from "reactstrap";
import {setToken, getToken} from './config/auth';   //helper functions to handle getting and setting a JSON Web token in localstorage
import {Link} from 'react-router-dom';

/*React Component Function: Login
*Param loggedIn: a JWT created by logging in. Only used to pass down to Login Functional component
*Param setLoggedIn: allows child component Login to change the status of loggedIn
*Param handleLogout: a function to handle all actions that should occur during a logout
*Param buttonTitle: a string to describe the name of the button. Used to disguise an add or edit button to be a login button
*Param buttonColor: a string to describe the button color, can set to "primary" (blue) or "danger" (red)
*Param startOpen: If true, sets up an open modal that will only close by logging in.
*Returns: When logged out, a button that opens up a login modal when clicked. When logged in, a button to logout. If startOpen is
 defined during a logout, a uncloseable login modal pops up.
*/
function Login({loggedIn, setLoggedIn, handleLogout, buttonTitle, buttonColor, startOpen}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [spinner, setSpinner] = useState(false);
    const [modal, setModal] = useState(false);
    const [alert, setAlert] = useState(false);
    const toggle = () => setModal(!modal);
    const onDismiss = () => setAlert(false);

    //Called when login form is submitted. Connects to backend to get a JSON Web Token
    const handleSubmit = (event) => {
        event.preventDefault();
        setSpinner(true);
        fetch(`${process.env.REACT_APP_API_URL}/api/users/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({Username : username, Password : password})
        }).then(response => {
            if(response.status === 200) {
                setAlert(false);
                setToken(response.headers.get('authentication'));
                setLoggedIn(getToken());
                setModal(false);
            } else {
                setAlert(true);
            }
            setSpinner(false);
        })
    }

    let displaySpinner = (spinner) ? <Spinner color = "primary"/> : null;

    let renderButtonLogin = buttonTitle ? <Button className = "details-btn" color = {buttonColor} onClick = {toggle}>{buttonTitle}</Button>
        : <button onClick = {toggle}>Login</button>
    if(startOpen) {
        return (
            <Modal isOpen = {true} className = 'loginmodal'>
                <ModalHeader key = "addhead">Login</ModalHeader>
                <ModalBody><Form onSubmit = {handleSubmit}>
                    <FormGroup>
                        <Label for = "username">Username</Label>
                        <Input type = "text" placeholder = "Username" id = "username" 
                            value = {username} required onChange = {({target}) => setUsername(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Label for = "password">Password</Label>
                        <Input type = "password" id = "password" 
                            value = {password} required onChange = {({target}) => setPassword(target.value)}/>
                    </FormGroup>
                    <FormGroup>
                        <Button color = "primary" type = "submit" block>Login</Button>
                        <Alert color = "warning" isOpen = {alert} toggle = {onDismiss}>Login Failed</Alert>
                        {displaySpinner}
                    </FormGroup>
                    <Link to='/'>Go Back Home</Link>
                </Form></ModalBody>
            </Modal>
        )
    }
    else if(loggedIn && buttonTitle) {
        return (
            <Button color = {buttonColor} onClick = {toggle}>{buttonTitle}</Button>
        );
    }else if(loggedIn){
        return (
            <button onClick = {() => handleLogout()}>Logout</button>
        )
    } else {
        return (
            <>
                {renderButtonLogin}
                <Modal isOpen = {modal} className = 'loginmodal'>
                    <ModalHeader key = "addhead" toggle = {toggle}>Login</ModalHeader>
                    <ModalBody><Form onSubmit = {handleSubmit}>
                        <FormGroup>
                            <Label for = "username">Username</Label>
                            <Input type = "text" placeholder = "Username" id = "username" 
                                value = {username} required onChange = {({target}) => setUsername(target.value)}/>
                        </FormGroup>
                        <FormGroup>
                            <Label for = "password">Password</Label>
                            <Input type = "password" id = "password" 
                                value = {password} required onChange = {({target}) => setPassword(target.value)}/>
                        </FormGroup>
                        <FormGroup>
                            <Button color = "primary" type = "submit" block>Login</Button>
                            <Alert color = "warning" isOpen = {alert} toggle = {onDismiss}>Login Failed</Alert>
                            {displaySpinner}
                        </FormGroup>
                    </Form></ModalBody>
                </Modal>
            </>
        )
    }
    
}

export default Login;