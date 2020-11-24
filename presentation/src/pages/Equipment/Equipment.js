import React from 'react';
import {Card, CardDeck} from 'reactstrap';
import EquipmentTable from './EquipmentTable';
import AddNewEquipment from './AddNewEquipment';
import Login from "../../Login";
import '../../stylesheets/pagecontent.css';

/* React functional component Equipment
*Param equipment: An array of all the equipment in the database.
*Param setEquipment: A useState function to update the value of equipment's state in the app.
*Param currentUser: An object containing the _id, username, and priority level of the current
 user logged in. If logged out, it will be an object with only a priority level at the value of -1.
*Param loggedIn: A JSON web token if logged in, undefined (false) if logged out.
*Param setLoggedIn: A useState function to change the value of loggedIn.
*Param handleLogout: a helper function to handle all logic of logging out.
*Returns a React functional component that makes up the equipment page.*/
function Equipment({equipment, setEquipment, currentUser, loggedIn, setLoggedIn, handleLogout}) {
  let displayAddEquipBtn = currentUser.Priority === 1 ? 
    <Card>
      <AddNewEquipment equipmentList = {equipment} setEquipment = {setEquipment}/>
    </Card>
    : null;
  let forceLogin = loggedIn ? null 
    : <Login loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout} startOpen = {true}/>
  
  return (
    <div className = "pagecontent">
      {forceLogin}
      {displayAddEquipBtn}
      <CardDeck className = "mr-0">
        <Card className = "mr-0">
          <EquipmentTable equipmentList = {equipment} setEquipment = {setEquipment} currentUser = {currentUser}/>
        </Card>
      </CardDeck>
    </div>
  );
}

export default Equipment;