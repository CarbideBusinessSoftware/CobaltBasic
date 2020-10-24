import React, {useEffect} from "react";
import {Table, Button} from "reactstrap";
import EditIssue from "./EditIssue";
import CloseRepair from "./CloseRepair";
import Login from "../../Login";
import SortTable from "../../SortTable";
import {displayDate} from '../../config/dateDisplay';
import "../../stylesheets/longtext.css";

function RepairsTable({equipment, repairs, setRepairs, currentUser, currentRepair, setCurrentRepair, loggedIn, setLoggedIn, handleLogout}) {
    const displayTableData = repairs.map((action, index) => {
        if(currentUser.Priority === 0 || currentUser.Priority === 1) {
            return(
                <tr key = {index}>
                    <td><Button onClick = {() => setCurrentRepair(action)}>Select</Button></td>
                    <td>{action.Machine_ID}</td>
                    <td>{action.Priority}</td>
                    <td className = "long-text">{action.Problem}</td>
                    <td>{displayDate(action.Date_Submitted)}</td>
                    <td>{action.Submitter}</td>
                    <td>
                        <EditIssue key = {action._id} issue = {action} repairs = {repairs} setRepairs = {setRepairs} equipment = {equipment}
                            currentRepair = {currentRepair} setCurrentRepair = {setCurrentRepair}/>
                    </td>
                    <td><CloseRepair key = {action._id} repair = {action} repairs = {repairs} setRepairs = {setRepairs} 
                            setCurrentRepair = {setCurrentRepair} equipment = {equipment}/>
                    </td>
                </tr>
            )
        } else {
            return(
                <tr key = {index}>
                    <td>
                        <Button onClick = {() => setCurrentRepair(action)}>Select</Button>
                    </td>
                    <td>{action.Machine_ID}</td>
                    <td>{action.Priority}</td>
                    <td className = "long-text">{action.Problem}</td>
                    <td>{displayDate(action.Date_Submitted)}</td>
                    <td>{action.Submitter}</td>
                    <td>
                        <Login loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout} 
                        buttonTitle = "Edit" buttonColor = "primary"/>
                    </td>
                    <td>
                        <Login loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} handleLogout = {handleLogout}
                        buttonTitle = "Submit" buttonColor = "danger"/>
                    </td>
                </tr>
            )
        }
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