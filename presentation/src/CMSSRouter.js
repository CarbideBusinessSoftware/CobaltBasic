import React, {useEffect, useState} from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from "./pages/Home/Home";
import PreventativeMaintenance from './pages/PMs/PreventativeMaintenance';
import Repairs from './pages/Repairs/Repairs';
import Equipment from './pages/Equipment/Equipment';
import Users from './pages/Users/Users';
import NavBar from './NavBar';
import {getToken, logout} from './config/auth';

/* functional component CMSSRouter
Uses React Router Dom to simulate page changes without actually needing to load a new page.
Contains all of the apps content except for the Navigation bar.*/
const CMSSRouter = () => {
    const [equipment, setEquipment] = useState([]); //Where the equipment array lives.
    const [loggedIn, setLoggedIn] = useState(getToken());   //Place to store the web token
    const [currentUser, setCurrentUser] = useState({priority : -1});    //An object describing the current user. Starts out as no user with a priority of -1.
    const [users, setUsers] = useState([]); //Where the array of users lives.
    const [repairs, setRepairs] = useState([]); //Where the array of repairs lives.
    const [repairModal, setRepairModal] = useState(true);   //A boolean telling the repairModal on the home page to start open.
    const setRepairToggle = () => setRepairModal(!repairModal); //A function that can close the repairModal on the home page.

    useEffect(() => {   //Once the page is loaded up, run the following functions to populate the equipment, user, and repair arrays.
        getEquipment();
        getUsers();
        getRepairs();
    }, []);
    
    useEffect(() => {   //Special use effect that refreshes everytime the value of loggedIn changes.
        getUserInfo();
    }, [loggedIn])

    const getUserInfo = () => { //Fills the currentUser hook with an object that describes the logged in user.
        if(getToken()) {
            fetch(`${process.env.REACT_APP_API_URL}/api/users/id/${getToken()}`)    //Reach out to users api to get the user object by using a JWT created by logging in
            .then(response => response.json()).then(res => {    
                if(res.error) { //Is the JWT expired?
                    handleLogout(); //Logout the user by clearing out the JWT
                } else {    //If the token is valid
                    setCurrentUser(res);    //Store the value of the logged in user into React hook currentUser
                }
            });
        }
    }

    const getEquipment = () => {    //Reach out to equipment server
        fetch(`${process.env.REACT_APP_API_URL}/api/equipment`)
        .then(response => response.json()).then(equip => setEquipment(equip));  //Store the equipment array into React hook equipment
    }

    const getUsers = () => {    //React out to user api/server
        fetch(`${process.env.REACT_APP_API_URL}/api/users`) //Get URI from .env file
        .then(response => response.json()).then(userList => {   //Make response from server a readable array
            userList = userList.sort((a,b) => { //Sort the users by alphabetical order
                if(a.Username.toLowerCase() < b.Username.toLowerCase()) {   //toLowerCase removes difference in values between an upper and lower case letter
                    return -1;
                } else {
                    return 1;
                }
            });
            setUsers(userList); //Take the sorted list of users and store it in React hook users
        });
    }

    const getRepairs = () => {  //Reach out to repairs api/server
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs`)
        .then(response => response.json()).then(res => {    //Convert response to readable object containing an array of all active and pending repair requests
            let sortedRes = res.sort((a, b) => {    //Sort the repairs by date submitted
                return new Date(b.Date_Submitted) - new Date(a.Date_Submitted); //need to convert strings into dates to properly compare for sorting
            });
            setRepairs(sortedRes)});    //Store sorted repairs array in React hook repairs.
    }

    const handleLogout = () => {    //Helper function to handle each step needed to logout a user.
        logout();   //Imported from auth.js file. Removes JWT from local storage.
        setLoggedIn(false); //Replaces JWT in React hook with a boolean of false.
        setCurrentUser({priority : -1});    //Replaces object describing logged in user with object depicting that no one is logged in. Priority 1 is admin
    } //Priority 0 is technician. Priority -1 is logged out user.
    //Returns a Router that contains each page of the app. A Route acts as a pseudo page that a react-router-dom Link can access.
    return(
        <Router>
            <div>
                <NavBar loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}/>
                <Switch>
                    <Route exact path="/users">
                        <Users currentUser = {currentUser} setCurrentUser = {setCurrentUser} users = {users} setUsers = {setUsers} 
                        loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}/>
                    </Route>
                    <Route exact path="/equipment">
                        <Equipment equipment = {equipment} setEquipment = {setEquipment} currentUser = {currentUser} 
                        loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}/>
                    </Route>
                    <Route exact path="/repairs">
                        <Repairs currentUser = {currentUser} equipment = {equipment} setEquipment = {setEquipment} 
                        loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout} 
                        repairs = {repairs} setRepairs = {setRepairs}/>
                    </Route>
                    <Route exact path="/maintenance">
                        <PreventativeMaintenance currentUser = {currentUser} equipment = {equipment} setEquipment = {setEquipment}/>
                    </Route>
                    <Route exact path="/">
                        <Home users = {users} setUsers = {setUsers} currentUser = {currentUser} equipment = {equipment} 
                        setEquipment = {setEquipment} repairs = {repairs} setRepairs = {setRepairs} 
                        repairModal = {repairModal} setRepairToggle = {setRepairToggle}/>
                    </Route>
                </Switch>
            </div>
        </Router>
    )
}

export default CMSSRouter;