import React from 'react';
import EditEquipment from './EditEquipment';
import RemoveEquipment from './RemoveEquipment';
import ViewHistory from "./ViewHistory";

function EquipmentTableRow({equipment, index, equipmentList, setEquipment, currentUser}) {
    if(currentUser.Priority === 1) {    //if the user is an admin, grant access to editing and deleting equipment.
        return(
            <tr key = {index}>
                <td>{equipment.Machine_ID}</td>
                <td>{equipment.Serial_Number}</td>
                <td>{equipment.Manufacturer}</td>
                <td>{equipment.Model_Number}</td>
                <td>{equipment.Machine_Type}</td>
                <td>{equipment.Priority}</td>
                <td>{equipment.Location}</td>
                <td>{equipment.Company_ID}</td>
                <td><ViewHistory equipmentItem = {equipment}/></td>                
                <td><EditEquipment key = {equipment._id} equipment = {equipment} equipmentList = {equipmentList} setEquipment = {setEquipment}/></td>
                <td><RemoveEquipment key = {equipment._id} equipment = {equipment} equipmentList = {equipmentList} setEquipment = {setEquipment}/></td>
            </tr>
        )
    } else {
        return( //otherwise, only allow the user to view and sort the table
            <tr key = {index}>
                <td>{equipment.Machine_ID}</td><td>{equipment.Serial_Number}</td>
                <td>{equipment.Manufacturer}</td>
                <td>{equipment.Model_Number}</td>
                <td>{equipment.Machine_Type}</td>
                <td>{equipment.Priority}</td>
                <td>{equipment.Location}</td>
                <td>{equipment.Company_ID}</td>
                <td><ViewHistory equipmentItem = {equipment}/></td>
                <td>Admin only</td>
                <td>Admin only</td>
            </tr>
        )
    }
}

export default EquipmentTableRow;