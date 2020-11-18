import React from "react";
import {Table} from "reactstrap";
import SortTable from "../../SortTable";
import RepairsTableRow from "./RepairsTableRow";
import "../../stylesheets/longtext.css";

/* React functional component RepairsTable
param equipment: an array of all the equipment objects.
param repairs: an array of all the repairs objects.
param setRepairs: a useState function to change the value of the repairs array above.
param currentUser: an object describing the user currently logged in.
param loggedIn: a JSON web token notifying the app that someone is logged in or a value of false if no one is logged in.
param setLoggedIn: a useState function to change the value of loggedIn above.
param handleLogout: a function to handle all of the logic when someone signs out.
returns a sortable table containing all current repairs in progress.*/
function RepairsTable({equipment, repairs, setRepairs, currentUser, loggedIn, setLoggedIn, handleLogout}) {
    //Generates all of the rows using the repairs array
    const displayTableData = repairs.map((action, index) => {
        if(action.Approved) {
            return (
                <RepairsTableRow key = {index + "row"} action = {action} index = {index} equipment = {equipment} repairs = {repairs} 
                    setRepairs = {setRepairs} currentUser = {currentUser} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                    handleLogout = {handleLogout} approved = {true}/>
            )
        } else {
            return null;
        } 
    });
    return(
        <Table hover>
            <thead><tr>
                <th>ID<SortTable data = {repairs} setData = {setRepairs} column = "Machine_ID"/></th>
                <th>Priority<SortTable data = {repairs} setData = {setRepairs} column = "Priority"/></th>
                <th>Issues</th>
                <th>Reported<SortTable data = {repairs} setData = {setRepairs} column = "Date_Submitted"/></th>
                <th>User <SortTable data = {repairs} setData = {setRepairs} column = "Submitter"/></th>
            </tr></thead>
            <tbody className = "table-body">{displayTableData}</tbody>
        </Table>
    )
}

export default RepairsTable;