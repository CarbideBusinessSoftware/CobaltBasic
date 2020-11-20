import React from 'react';
import {Table} from 'reactstrap';
import SortTable from "../../SortTable";
import RepairsTableRow from "./RepairsTableRow";

/* React functional component RepairsPending
*param equipment: an array of all equipment items.
*param repairs: an array of all repairs.
*param setRepairs: a React useState hook function to change the state/value of the repairs array.
*param currentUser: an object describing the user currently logged in. If no user is logged in, it is a simple object
    with a priority value of -1.
*param loggedIn: a JSON web token used for authentication if logged in. A boolean value of false if logged out.
*param setLoggedIn: a useState function to change the value of loggedIn.
*param handleLogout: a function that handles all changes needed to be made when a user logs out.
*Returns a table of pending repairs, if any. If there are no pending repairs, returns a div stating so.
**/
function RepairsPending({equipment, repairs, setRepairs, currentUser, loggedIn, setLoggedIn, handleLogout}) {
    const displayTableData = repairs.map((action, index) => {
        if(!action.Approved) {  //For every repair not approved, generate a table row.
            return (
                <RepairsTableRow key = {index + "row"} action = {action} index = {index} equipment = {equipment} repairs = {repairs} 
                    setRepairs = {setRepairs} currentUser = {currentUser} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                    handleLogout = {handleLogout} approved = {false}/>
            )
        } else {    //If the repair in the array is already approved, don't display it in this React component
            return null;
        }
    });

    let numPending = repairs.filter(value => {  //capture a count of all the repairs yet to be approved.
        return value.Approved === false;
    });

    if( numPending.length > 0) {    //If there is at least one pending repair, display a table with the pending requests
        return (
            <Table hover>
                <thead>
                    <tr>
                        <th>ID<SortTable data = {repairs} setData = {setRepairs} column = "Machine_ID"/></th>
                        <th>Priority<SortTable data = {repairs} setData = {setRepairs} column = "Priority"/></th>
                        <th>Issues</th>
                        <th>Reported<SortTable data = {repairs} setData = {setRepairs} column = "Date_Submitted"/></th>
                        <th>User <SortTable data = {repairs} setData = {setRepairs} column = "Submitter"/></th>
                    </tr>
                </thead>
                <tbody>{displayTableData}</tbody>
            </Table>
        )
    } else {    //Otherwise, display a notice of no pending requests.
        return (
            <div>No pending repairs</div>
        )
    }
}

export default RepairsPending;