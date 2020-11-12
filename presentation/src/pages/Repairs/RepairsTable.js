import React from "react";
import {Table} from "reactstrap";
import SortTable from "../../SortTable";
import RepairsTableRow from "./RepairsTableRow";
import "../../stylesheets/longtext.css";

function RepairsTable({equipment, repairs, setRepairs, currentUser, currentRepair, setCurrentRepair, loggedIn, setLoggedIn, handleLogout}) {
    const displayTableData = repairs.map((action, index) => {
        return (
            <RepairsTableRow action = {action} index = {index} equipment = {equipment} repairs = {repairs} 
                currentUser = {currentUser} currentRepair = {currentRepair} setCurrentRepair = {setCurrentRepair} 
                loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}/>
        )
    });
    return(
        <Table>
            <thead><tr>
                <th>Select</th>
                <th>ID<SortTable data = {repairs} setData = {setRepairs} column = "Machine_ID"/></th>
                <th>Priority<SortTable data = {repairs} setData = {setRepairs} column = "Priority"/></th>
                <th>Issues</th>
                <th>Reported<SortTable data = {repairs} setData = {setRepairs} column = "Date_Submitted"/></th>
                <th>User <SortTable data = {repairs} setData = {setRepairs} column = "Submitter"/></th>
                <th>Edit</th>
                <th>Submit</th>
            </tr></thead>
            <tbody className = "table-body">{displayTableData}</tbody>
        </Table>
    )
}

export default RepairsTable;