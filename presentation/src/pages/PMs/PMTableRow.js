import React, {useState} from 'react';
import EditMaintenance from "./EditMaintenance";
import {displayDate} from '../../config/dateDisplay';
import ViewTasks from "./ViewTasks";
import CloseMaintenance from "./CloseMaintenance";
import '../../stylesheets/tabledetails.css';

function PMTableRow({action, equipment, prevent, setPrevent, currentUser}) {
    const [viewDetails, setViewDetails] = useState(false);  //When true, details of an equipment item will display. When false, details will be hidden

    let details;
    if(viewDetails && (currentUser.Priority === 1 || currentUser.Priority === 0)) {
        details = <tr className = "details-row">
            <td colSpan = "3">
                <div className = "details">
                    <ViewTasks key = {action._id} PMSet = {action.PM_Items}/>
                    <EditMaintenance key = {action._id + "edit"} equipment = {equipment} maintain = {action} 
                        prevent = {prevent} setPrevent = {setPrevent}/>
                    <CloseMaintenance key = {action._id + "close"} request = {action} prevent = {prevent} setPrevent = {setPrevent}
                        listLength = {action.PM_Items.length} equipment = {equipment}/>
                </div>
            </td>
        </tr>
    } else if(viewDetails) {
        details = <tr className = "details-row">
            <td colSpan = "3">
                <div className = "details">
                    <ViewTasks key = {action._id} PMSet = {action.PM_Items}/>
                    <div>Login to edit or close a PM</div>
                </div>
            </td>
        </tr>
    }

    let displayFrequency = (action.PM_Frequency === 7) ? "Weekly"
        : (action.PM_Frequency === 30) ? "Monthly"
        : (action.PM_Frequency === 180) ? "Semi-Annually"
        : (action.PM_Frequency === 365) ? "Annually"
        : `${action.PM_Frequency} days`;

    return(
        <>
            <tr className = "clickable" key = {action._id} onClick = {() => setViewDetails(!viewDetails)}>
                <td>{action.Machine_ID}</td>
                <td>{displayDate(action.Date_Scheduled)}</td>
                <td>{displayFrequency}</td>
            </tr>
            {details}
        </>
    )
}

export default PMTableRow;