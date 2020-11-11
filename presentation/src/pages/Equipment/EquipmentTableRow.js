import React, {useState} from 'react';
import EditEquipment from './EditEquipment';
import RemoveEquipment from './RemoveEquipment';
import ViewHistory from "./ViewHistory";
import '../../stylesheets/tabledetails.css';

function EquipmentTableRow({equipment, index, equipmentList, setEquipment, currentUser}) {
    const [viewDetails, setViewDetails] = useState(false);  //When true, details of an equipment item will display. When false, details will be hidden

    let details;   //If turned off, will be undefined 
    if(viewDetails && currentUser.Priority === 1) {   //Includes buttons to edit/delete equipment as well as view history
        details = <td colSpan = "8">
            <div className = "details">
                <ViewHistory equipmentItem = {equipment}/>          
                <EditEquipment key = {equipment._id} equipment = {equipment} equipmentList = {equipmentList} setEquipment = {setEquipment}/>
                <RemoveEquipment key = {equipment._id} equipment = {equipment} equipmentList = {equipmentList} setEquipment = {setEquipment}/>
            </div>
        </td>
    } else if(viewDetails && currentUser.Priority === 0) {
        details = <td colSpan = "8">
            <div className = "details">
                <ViewHistory equipmentItem = {equipment}/>          
                <div>Admin login required to Edit or delete equipment</div>
            </div>
        </td>
    }

    if(currentUser.Priority === 1) {    //if the user is an admin, grant access to editing and deleting equipment.
        return(
            <>
                <tr key = {index} className = "clickable" onClick = {() => setViewDetails(!viewDetails)}>
                    <td>{equipment.Machine_ID}</td>
                    <td>{equipment.Serial_Number}</td>
                    <td>{equipment.Manufacturer}</td>
                    <td>{equipment.Model_Number}</td>
                    <td>{equipment.Machine_Type}</td>
                    <td>{equipment.Priority}</td>
                    <td>{equipment.Location}</td>
                    <td>{equipment.Company_ID}</td>
                </tr>
                {details}
            </>
        )
    } else {
        return( //otherwise, only allow the user to view and sort the table
            <>
                <tr key = {index} className = "clickable" onClick = {() => setViewDetails(!viewDetails)}>
                    <td>{equipment.Machine_ID}</td>
                    <td>{equipment.Serial_Number}</td>
                    <td>{equipment.Manufacturer}</td>
                    <td>{equipment.Model_Number}</td>
                    <td>{equipment.Machine_Type}</td>
                    <td>{equipment.Priority}</td>
                    <td>{equipment.Location}</td>
                    <td>{equipment.Company_ID}</td>
                </tr>
                {details}
            </>
        )
    }
}

export default EquipmentTableRow;