import React, {useState} from 'react';
import {Card, CardDeck, Row, Col} from 'reactstrap';
import UsersTable from './UsersTable';
import AddNewUser from './AddNewUser';
import SingleUser from './SingleUser';
import Login from '../../Login';
import "../../stylesheets/pagecontent.css";

function Users({users, setUsers, currentUser, loggedIn, setLoggedIn, handleLogout}) {
  let displayAddUserBtn = currentUser.Priority === 1 ? <Card><AddNewUser users = {users} setUsers = {setUsers}/></Card>
    : null;
  let displayTable = currentUser.Priority === 1 ? <UsersTable users = {users} setUsers = {setUsers} currentUser = {currentUser}/>
    : <SingleUser users = {users} setUsers = {setUsers} currentUser = {currentUser}/>

    let forceLogin = loggedIn ? null 
    : <Login loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout} startOpen = {true}/>

  return (
    <div className="pagecontent">
      {forceLogin}
      {displayAddUserBtn}
      <CardDeck>
        <Card>{displayTable}</Card>
      </CardDeck>
    </div>
  );
}

export default Users;