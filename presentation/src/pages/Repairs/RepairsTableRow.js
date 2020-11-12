import React, {useState} from 'react';
import EditIssue from "./EditIssue";
import CloseRepair from "./CloseRepair";
import Login from "../../Login";
import {displayDate} from '../../config/dateDisplay';

function RepairsTableRow({action, index, equipment, repairs, setRepairs, currentUser, currentRepair, setCurrentRepair, loggedIn, setLoggedIn, handleLogout}) {
    const [viewDetails, setViewDetails] = useState(false);  //When true, details of an equipment item will display. When false, details will be hidden

    if(currentUser.Priority === 0 || currentUser.Priority === 1) {
        return(
            <tr key = {index}>
                <td>Select</td>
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
                    Select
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
}

export default RepairsTableRow;