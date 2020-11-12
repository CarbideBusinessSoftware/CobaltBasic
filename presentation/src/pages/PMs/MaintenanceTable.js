import React, {useCallback, useEffect} from "react";
import {Table} from "reactstrap";
import SortTable from "../../SortTable";
import PMTableRow from "./PMTableRow";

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
        return (
            <PMTableRow key = {index + "TableRow"} action = {action} equipment = {equipment} prevent = {prevent} 
                setPrevent = {setPrevent} currentUser = {currentUser}/> 
        );
    });
    
    return(
        <Table hover>
            <thead>
                <tr>
                    <th>Machine ID<SortTable data = {prevent} setData = {setPrevent} column = "Machine_ID"/></th>
                    <th>Scheduled Date<SortTable data = {prevent} setData = {setPrevent} column = "Date_Scheduled"/></th>
                    <th>Frequency<SortTable data = {prevent} setData = {setPrevent} column = "PM_Frequency"/></th>
                </tr>
            </thead>
            <tbody>{displayTableData}</tbody>
        </Table>
    )
}

export default MaintenanceTable;