import React from 'react';
import {Table} from 'reactstrap';
import EditEquipment from './EditEquipment';
import RemoveEquipment from './RemoveEquipment';
import SortTable from "../../SortTable";
import ViewHistory from "./ViewHistory";

/*Functional component EquipmentTable
*param equipmentList: an array of all Equipment. A useState varaible.
*param setEquipment: a useState function to change the value of param equipmentList.
*param currentUser: an object describing the logged in user. Includes values for Username, Priority, and _id.
 Admins have priority of 1, technicians have priority of 0, and logged out have priority of -1 as well as
 no Username or _id key value pairs. 
*returns a table of all the equipment*/
function EquipmentTable({equipmentList, setEquipment, currentUser}) {
    const displayTableData = equipmentList.map((item, index) => {   //generates a table row for each equipment item.
        if(currentUser.Priority === 1) {    //if the user is an admin, grant access to editing and deleting equipment.
            return(
                <tr key = {index}>
                    <td>{item.Machine_ID}</td>
                    <td>{item.Serial_Number}</td>
                    <td>{item.Manufacturer}</td>
                    <td>{item.Model_Number}</td>
                    <td>{item.Machine_Type}</td>
                    <td>{item.Priority}</td>
                    <td>{item.Location}</td>
                    <td>{item.Company_ID}</td>
                    <td><ViewHistory equipmentItem = {item}/></td>                
                    <td><EditEquipment key = {item._id} equipment = {item} equipmentList = {equipmentList} setEquipment = {setEquipment}/></td>
                    <td><RemoveEquipment key = {item._id} equipment = {item} equipmentList = {equipmentList} setEquipment = {setEquipment}/></td>
                </tr>
            )
        } else {
            return( //otherwise, only allow the user to view and sort the table
                <tr key = {index}>
                    <td>{item.Machine_ID}</td><td>{item.Serial_Number}</td>
                    <td>{item.Manufacturer}</td>
                    <td>{item.Model_Number}</td>
                    <td>{item.Machine_Type}</td>
                    <td>{item.Priority}</td>
                    <td>{item.Location}</td>
                    <td>{item.Company_ID}</td>
                    <td><ViewHistory equipmentItem = {item}/></td>
                    <td>Admin only</td>
                    <td>Admin only</td>
                </tr>
            )
        }
    });

    return (
        <Table>
            <thead><tr>
                <th>Machine ID<SortTable data = {equipmentList} setData = {setEquipment} column = "Machine_ID"/></th>
                <th>Serial Number<SortTable data = {equipmentList} setData = {setEquipment} column = "Serial_Number"/></th>
                <th>Manufacturer<SortTable data = {equipmentList} setData = {setEquipment} column = "Manufacturer"/></th>
                <th>Model Number<SortTable data = {equipmentList} setData = {setEquipment} column = "Model_Number"/></th>
                <th>Machine Type<SortTable data = {equipmentList} setData = {setEquipment} column = "Machine_Type"/></th>
                <th>Priority<SortTable data = {equipmentList} setData = {setEquipment} column = "Priority"/></th>
                <th>Location<SortTable data = {equipmentList} setData = {setEquipment} column = "Location"/></th>
                <th>Company ID<SortTable data = {equipmentList} setData = {setEquipment} column = "Company_ID"/></th>
                <th>View History</th>
                <th>Edit Equipment</th>
                <th>Delete Equipment</th>
            </tr></thead>
            <tbody>{displayTableData}</tbody>
        </Table>
    )
}

export default EquipmentTable;