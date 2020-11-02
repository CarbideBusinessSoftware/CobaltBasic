import React, {useCallback, useEffect} from "react";
import {Table} from "reactstrap";
import EditMaintenance from "./EditMaintenance";
import {displayDate} from '../../config/dateDisplay';
import ViewTasks from "./ViewTasks";
import CloseMaintenance from "./CloseMaintenance";
import SortTable from "../../SortTable";

function MaintenanceTable({equipment, prevent, setPrevent, currentUser}) {
    const getMaintenance = useCallback(() => {
        fetch(`${process.env.REACT_APP_API_URL}/api/maintenance`)
        .then(response => response.json()).then(maintenance => {
            let sortedMaintenance = maintenance.sort((a, b) => {
                return new Date(a.Date_Scheduled) - new Date(b.Date_Scheduled);
            });
            setPrevent(sortedMaintenance)
        });
    },[setPrevent]);

    useEffect(() => {
        getMaintenance();
    }, [getMaintenance]);

    const displayTableData = prevent.map((action, index) => {
        let displayFrequency = (action.PM_Frequency === 7) ? "Weekly"
            : (action.PM_Frequency === 30) ? "Monthly"
            : (action.PM_Frequency === 180) ? "Semi-Annually"
            : (action.PM_Frequency === 365) ? "Annually"
            : `${action.PM_Frequency} days`
        if(currentUser.Priority === 0 || currentUser.Priority === 1) {
            return(
                <tr key = {action._id}>
                    <td>{action.Machine_ID}</td>
                    <td><ViewTasks key = {action._id} PMSet = {action.PM_Items}/></td>
                    <td>{displayDate(action.Date_Scheduled)}</td>
                    <td>{displayFrequency}</td>
                    <td><EditMaintenance key = {action._id} equipment = {equipment} maintain = {action} prevent = {prevent} setPrevent = {setPrevent}/></td>
                    <td><CloseMaintenance key = {action._id} request = {action} prevent = {prevent} setPrevent = {setPrevent} listLength = {action.PM_Items.length} equipment = {equipment}/></td>
                </tr>
            )
        } else {
            return(
                <tr key = {action._id}>
                    <td>{action.Machine_ID}</td>
                    <td><ViewTasks key = {action._id} PMSet = {action.PM_Items}/></td>
                    <td>{displayDate(action.Date_Scheduled)}</td>
                    <td>{displayFrequency}</td>
                    <td>Login to edit</td><td>Login to delete</td>
                </tr>
            )
        }

    });
    
    return(
        <Table>
            <thead>
                <tr>
                    <th>Machine ID<SortTable data = {prevent} setData = {setPrevent} column = "Machine_ID"/></th>
                    <th>Tasks</th>
                    <th>Scheduled Date<SortTable data = {prevent} setData = {setPrevent} column = "Date_Scheduled"/></th>
                    <th>Frequency<SortTable data = {prevent} setData = {setPrevent} column = "PM_Frequency"/></th>
                    <th>Edit PM</th>
                    <th>Close PM</th>
                </tr>
            </thead>
            <tbody>{displayTableData}</tbody>
        </Table>
    )
}

export default MaintenanceTable;