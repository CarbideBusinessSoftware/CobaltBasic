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

/* React functional component RepairsTableRow
*param action: the repair the table row will represent.
*param index: the index of the repair within the repairs array.
*param equipment: an array of all the equipment objects.
*param repairs: an array of all repair objects.
*param setRepairs: a useState function to change the value of the repairs array.
*param currentUser: an object representing the logged in user.
*param loggedIn: a JSON web token representing the logged in user. If no user is logged in, this is a boolean with a value of false.
*param setLoggedIn: a useState function that can change the value of loggedIn
*param handleLogout: a function used to handle everything related to logging out.
*param approved: a boolean demonstrating whether the table rows should be for the approved repairs table or the pending approval table
*Returns a table row with details of a repair. This clickable row will make another row appear with buttons or options.*/
function RepairsTableRow({action, index, equipment, repairs, setRepairs, currentUser, loggedIn, setLoggedIn, handleLogout, approved}) {
    const [viewDetails, setViewDetails] = useState(false);  //When true, details of an equipment item will display. When false, details will be hidden
    const [priority, setPriority] = useState(action.Priority);  //Used for pending repairs only.

    //progressOrApprove will contain either the RepairsProgress or EditPriority component depending on whether the row is for
    //the approved Repairs Table or the Pending Approval table.
    let progressOrApprove = approved ? <RepairsProgress repairs = {repairs} setRepairs = {setRepairs} currentRepair = {action} 
        currentUser = {currentUser}/>
        : <EditPriority priority = {priority} setPriority = {setPriority}/>;
    //If this row is a pending table row, we want to display an approve button. Nothing otherwise.
    let approveButton = !approved ? <Approve repair = {action} repairs = {repairs} setRepairs = {setRepairs} priority = {priority}/>
        : null;
    //closeOrReject is a bit complex. If this is an approved table row and the user is logged in, closeOrReject will be a CloseRepair button.
    let closeOrReject = (approved && (currentUser.Priority === 1 ||currentUser.Priority === 0)) ? 
            <CloseRepair key = {action._id + "close"} repair = {action} repairs = {repairs} 
                setRepairs = {setRepairs} equipment = {equipment}/> 
        : approved ? //If the table row represents an approved repair but the user is logged out, it will be a login button disguised as a submit button.
            <Login key = {action._id + "closeLogin"} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                handleLogout = {handleLogout} buttonTitle = "Submit" buttonColor = "danger"/>
        : (currentUser.Priority === 1 || currentUser.Priority === 0) ?  //If pending approval repair and user is logged in, be a delete button with text "Reject".
            <DeleteRepair repair = {action} repairs = {repairs} setRepairs = {setRepairs} buttonText = "Reject"/>
        :  //If user is logged out and the repair is pending, be a login button disguised as a Reject/delete button. 
            <Login key = {action._id + "closeLogin"} loggedIn = {loggedIn} setLoggedIn = {setLoggedIn} 
                handleLogout = {handleLogout} buttonTitle = "Reject" buttonColor = "danger"/>

    let details;    //the hidden row that can be displayed by clicking on the visible row.
    if(viewDetails && (currentUser.Priority === 1 || currentUser.Priority === 0)) { //If logged in, display the details with usable buttons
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
    } else if(viewDetails) {    //If logged out details should have several disguised login buttons.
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
    //Return the table header and all of the proper table data depending on whether you are logged in and which table the row is in.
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