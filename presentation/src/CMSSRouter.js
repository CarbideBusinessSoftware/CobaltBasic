import React, {useEffect, useState} from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from "./pages/Home/Home";
import PreventativeMaintenance from './pages/PMs/PreventativeMaintenance';
import Repairs from './pages/Repairs/Repairs';
import Equipment from './pages/Equipment/Equipment';
import Users from './pages/Users/Users';
import NavBar from './NavBar';
import {getToken, logout} from './config/auth';

const CMSSRouter = () => {
    const [equipment, setEquipment] = useState([]);
    const [loggedIn, setLoggedIn] = useState(getToken());
    const [currentUser, setCurrentUser] = useState({priority : -1});
    const [users, setUsers] = useState([]);
    const [repairs, setRepairs] = useState([]);
    const [repairModal, setRepairModal] = useState(true);
    const setRepairToggle = () => setRepairModal(!repairModal);

    useEffect(() => {
        getEquipment();
        getUsers();
        getRepairs();
    }, []);
    
    useEffect(() => {
        getUserInfo();
    }, [loggedIn])

    const getUserInfo = () => {
        if(getToken()) {
            fetch(`${process.env.REACT_APP_API_URL}/api/users/id/${getToken()}`)
            .then(response => response.json()).then(res => {
                if(res.error) {
                    handleLogout();
                } else {
                    setCurrentUser(res);
                }
            });
        }
    }

    const getEquipment = () => {
        fetch(`${process.env.REACT_APP_API_URL}/api/equipment`)
        .then(response => response.json()).then(equip => setEquipment(equip));
    }

    const getUsers = () => {
        fetch(`${process.env.REACT_APP_API_URL}/api/users`)
        .then(response => response.json()).then(userList => {
            userList = userList.sort((a,b) => {
                if(a.Username.toLowerCase() < b.Username.toLowerCase()) {
                    return -1;
                } else {
                    return 1;
                }
            });
            setUsers(userList);
        });
    }

    const getRepairs = () => {
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs`)
        .then(response => response.json()).then(res => {
            let sortedRes = res.sort((a, b) => {
                return new Date(b.Date_Submitted) - new Date(a.Date_Submitted);
            });
            setRepairs(sortedRes)});
    }

    const handleLogout = () => {
        logout();
        setLoggedIn(false);
        setCurrentUser({priority : -1});
      }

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