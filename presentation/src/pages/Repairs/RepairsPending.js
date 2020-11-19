import React from 'react';
import {Table} from 'reactstrap';
import SortTable from "../../SortTable";
import RepairsTableRow from "./RepairsTableRow";

function RepairsPending({equipment, repairs, setRepairs, currentUser, loggedIn, setLoggedIn, handleLogout}) {
    const displayTableData = repairs.map((action, index) => {
        if(!action.Approved) {
            return (
                <RepairsTableRow key = {index + "row"} action = {action} index = {index} equipment = {equipment} repairs = {repairs} 
                    setRepairs = {setRepairs} currentUser = {currentUser} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                    handleLogout = {handleLogout} approved = {false}/>
            )
        } else {
            return null;
        }
    });

    let numPending = repairs.filter(value => {
        return value.Approved === false;
    });

    if( numPending.length > 0) {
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
    } else {
        return (
            <div>No pending repairs</div>
        )
    }
}

export default RepairsPending;