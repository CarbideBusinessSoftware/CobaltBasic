import React from 'react';
import {Button} from 'reactstrap';

function RemoveEquipment({equipment, equipmentList, setEquipment}) {
    const handleDelete = (event) => {
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/equipment/${equipment._id}`, {
            method : "DELETE"
        }).then(response => response.json()).then(res => {
            let equipCopy = [...equipmentList];
            equipCopy = equipCopy.filter(equip => equip._id !== res.deletedItem._id);
            setEquipment(equipCopy);
        });
    }
    return (
        <Button color = "danger" onClick = {handleDelete} block>Delete</Button>
    )
}

export default RemoveEquipment;