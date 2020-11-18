import React from 'react';
import {Card} from 'reactstrap';
import RepairsTable from "./RepairsTable";
import RepairsPending from "./RepairsPending";
import AddNewIssue from "./AddNewIssue";
import "../../stylesheets/pagecontent.css";

/*Functional component Repairs
*Param equipment: Array of all equipment items
*Param currentUser: Object representing the currently logged in user
*Param loggedIn: A JSON web token if logged in, undefined (false) if logged out.
*Param setLoggedIn: A useState function to change the value of loggedIn.
*Param handleLogout: a helper function to handle all logic of logging out.
*Param repairs: An array of all active repair requests.
*Param setRepairs: A useState function to change the value of the repairs array.
*Returns the Repairs page */
function Repairs({equipment, currentUser, loggedIn, setLoggedIn, handleLogout, repairs, setRepairs}) {
  return (
    <div className = "pagecontent">
      <Card>
        <AddNewIssue repairs = {repairs} setRepairs = {setRepairs} equipment = {equipment}/>
      </Card>
      <Card>
        <div>Pending Approval</div>
        <RepairsPending currentUser = {currentUser} repairs = {repairs} setRepairs = {setRepairs} 
          equipment = {equipment} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
          handleLogout = {handleLogout}/>
      </Card>
      <Card>
        <RepairsTable currentUser = {currentUser} repairs = {repairs} setRepairs = {setRepairs} 
          equipment = {equipment} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
          handleLogout = {handleLogout}/>
      </Card>
    </div>
  );
}

export default Repairs;