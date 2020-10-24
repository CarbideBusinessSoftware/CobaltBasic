import React, {useState} from 'react';
import {Card} from 'reactstrap';
import RepairsTable from "./RepairsTable";
import AddNewIssue from "./AddNewIssue";
import RepairsProgress from './RepairsProgress';
import "../../stylesheets/pagecontent.css";

/*Functional component Repairs
*Param equipment: Array of all equipment items
*Param currentUser: Object representing the currently logged in user
*Param loggedIn: A JSON web token if logged in, undefined (false) if logged out.
*Param setLoggedIn: A useState function to change the value of loggedIn.
*Param handleLogout: a helper function to handle all logic of logging out.
*Returns the Repairs page */
function Repairs({equipment, currentUser, loggedIn, setLoggedIn, handleLogout, repairs, setRepairs}) {
  const [currentRepair, setCurrentRepair] = useState();

  return (
    <div className = "pagecontent">
      <Card className = "table-card">
          <AddNewIssue repairs = {repairs} setRepairs = {setRepairs} equipment = {equipment}/>
        <RepairsTable currentUser = {currentUser} currentRepair = {currentRepair} setCurrentRepair = {setCurrentRepair} 
          repairs = {repairs} setRepairs = {setRepairs} equipment = {equipment} loggedIn = {loggedIn} 
          setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}/>
      </Card>
      <Card className = "progress-card">
        <RepairsProgress currentRepair = {currentRepair} currentUser = {currentUser} 
          repairs = {repairs} setRepairs = {setRepairs}/>
      </Card>
    </div>
  );
}

export default Repairs;