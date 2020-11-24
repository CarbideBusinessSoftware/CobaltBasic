import React from 'react';
import {Card, CardDeck} from 'reactstrap';
import UsersTable from './UsersTable';
import AddNewUser from './AddNewUser';
import SingleUser from './SingleUser';
import Login from '../../Login';
import "../../stylesheets/pagecontent.css";

function Users({users, setUsers, currentUser, setCurrentUser, loggedIn, setLoggedIn, handleLogout}) {
  let displayAddUserBtn = currentUser.Priority === 1 ? <Card><AddNewUser users = {users} setUsers = {setUsers}/></Card>
    : null;
  let displayTable = currentUser.Priority === 1 ? <UsersTable users = {users} setUsers = {setUsers} currentUser = {currentUser}/>
    : <SingleUser users = {users} setUsers = {setUsers} currentUser = {currentUser} setCurrentUser = {setCurrentUser}/>

    let forceLogin = loggedIn ? null 
    : <Login loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout} startOpen = {true}/>

  return (
    <div className="pagecontent">
      {forceLogin}
      {displayAddUserBtn}
      <CardDeck className = "mr-0">
        <Card className = "mr-0">
          {displayTable}
        </Card>
      </CardDeck>
    </div>
  );
}

export default Users;