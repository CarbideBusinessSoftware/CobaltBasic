import React from 'react';
import {Button} from 'reactstrap';

/* functional component RemoveEquipment
param equipment: the equipment object to delete
param equipmentList: the frontend array of equipment objects. Needed in order to remove specific equipment object.
param setEquipment: useState function to change the value of equipmentList
returns a button that when pressed, will delete the equipment item as well as its history*/
function RemoveEquipment({equipment, equipmentList, setEquipment}) {
    const handleDelete = (event) => {   //Function used to delete equipment when button is pressed
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/equipment/${equipment._id}`, {  //Delete request of equipment item
            method : "DELETE"
        }).then(response => response.json()).then(res => {  //Make response from server readable
            fetch(`${process.env.REACT_APP_API_URL}/api/history/${equipment._id}`)  //Find the history of the deleted item on the server
            .then(response => response.json()).then(historyItem => {    //Make the history object readable
                fetch(`${process.env.REACT_APP_API_URL}/api/history/${historyItem[0]._id}`, {   //Then delete that history item using the id
                    method : "DELETE"
                });
            })
            let equipCopy = [...equipmentList];     //Make a copy of the equipment array
            equipCopy = equipCopy.filter(equip => equip._id !== res.deletedItem._id);   //take out the deleted equipment to reflect the backend change
            setEquipment(equipCopy);    //Assign the copied and edited array to original array. This removes the deleted item from the frontend
        });                             //and causes a refresh of React components to occur.
    }
    return (
        <Button className = "details-btn" color = "danger" onClick = {handleDelete}>Delete</Button>
    )
}

export default RemoveEquipment;