import React, {useState} from 'react';
import EditIssue from "./EditIssue";
import CloseRepair from "./CloseRepair";
import RepairsProgress from "./RepairsProgress";
import DeleteRepair from "./DeleteRepair";
import Approve from "./Approve";
import EditPriority from './EditPriority';
import Login from "../../Login";
import {displayDate} from '../../config/dateDisplay';
import "../../stylesheets/progress.css";

function RepairsTableRow({action, index, equipment, repairs, setRepairs, currentUser, loggedIn, setLoggedIn, handleLogout, approved}) {
    const [viewDetails, setViewDetails] = useState(false);  //When true, details of an equipment item will display. When false, details will be hidden
    const [priority, setPriority] = useState(action.Priority);

    let progressOrApprove = approved ? <RepairsProgress repairs = {repairs} setRepairs = {setRepairs} currentRepair = {action} 
        currentUser = {currentUser}/>
        : <EditPriority priority = {priority} setPriority = {setPriority}/>;

    let approveButton = !approved ? <Approve repair = {action} repairs = {repairs} setRepairs = {setRepairs} priority = {priority}/>
        : null;

    let closeOrReject = (approved && (currentUser.Priority === 1 ||currentUser.Priority === 0)) ? 
            <CloseRepair key = {action._id + "close"} repair = {action} repairs = {repairs} 
                setRepairs = {setRepairs} equipment = {equipment}/> 
        : approved ? 
            <Login key = {action._id + "closeLogin"} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                handleLogout = {handleLogout} buttonTitle = "Submit" buttonColor = "danger"/>
        : (currentUser.Priority === 1 || currentUser.Priority === 0) ?
            <DeleteRepair repair = {action} repairs = {repairs} setRepairs = {setRepairs} buttonText = "Reject"/>
        :   <Login key = {action._id + "closeLogin"} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
        handleLogout = {handleLogout} buttonTitle = "Reject" buttonColor = "danger"/>

    let details;
    if(viewDetails && (currentUser.Priority === 1 || currentUser.Priority === 0)) {
        details = <tr  className = 'repairs-progress' key = {index + "loggedInDetails"}>
            <td colSpan = "5">
                <div>
                    <div className = "details-buttons">
                        <EditIssue key = {action._id + "edit"} issue = {action} repairs = {repairs} setRepairs = {setRepairs} 
                            equipment = {equipment}/>
                        {approveButton}
                        {closeOrReject}
                    </div>
                    {progressOrApprove}
                </div>
            </td>
        </tr>
    } else if(viewDetails) {
        details = <tr className = 'repairs-progress' key = {index + "loggedOutDetails"}>
            <td colSpan = "5">
                <div>
                    <div className = "details-buttons">
                        <Login key = {action._id + "editLogin"} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                            handleLogout = {handleLogout} buttonTitle = "Edit" buttonColor = "primary"/>
                        {closeOrReject}

                    </div>
                    {progressOrApprove}
                </div>
            </td>
        </tr>
    }
    
    return(
        <>
            <tr key = {index} className = "clickable" onClick = {() => setViewDetails(!viewDetails)}>
                <td>{action.Machine_ID}</td>
                <td>{action.Priority}</td>
                <td className = "long-text">{action.Problem}</td>
                <td>{displayDate(action.Date_Submitted)}</td>
                <td>{action.Submitter}</td>
            </tr>
            {details}
        </>
    )
}

export default RepairsTableRow;