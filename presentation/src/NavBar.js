import React from 'react';
import {Link} from 'react-router-dom';
import './stylesheets/NavBar.css';
import Login from './Login';

/*React Component Function: NavBar
*Param loggedIn: a JWT created by logging in. Only used to pass down to Login Functional component
*Param setLoggedIn: allows child component Login to change the status of loggedIn
*Param handleLogout: a function to pass to child Login to handle all actions that should occur during a logout
*Return: a nav component with 5 Link components and 1 login component. This return creates the Navigation bar
*of the app
*/
const NavBar = ({loggedIn, setLoggedIn, handleLogout}) =>{
    return(
        <nav>
            <Link to='/' className="NavLink Home"><p>Home</p></Link>
            <Link to='/repairs' className="NavLink Repairs"><p>Repairs</p></Link>
            <Link to='/maintenance' className="NavLink PM"><p>Preventative Maintenance</p></Link>
            <Link to='/equipment' className="NavLink Equipment"><p>Equipment</p></Link>
            <Link to='/users' className="NavLink Users"><p>Users</p></Link>
            <Login className = "NavLink Login" loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}/>
        </nav>
    )
}

export default NavBar;