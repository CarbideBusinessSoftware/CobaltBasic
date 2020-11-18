import React from 'react';
import {Button} from 'reactstrap';

/* functional component DeleteRepair
*param repair: The specific repair to be deleted
*param repairs: The full array of repairs, which will be edited once the repair is closed
*param setRepairs: A useState function that will update the value of repairs
*returns a button that will delete the repair without writing to the equipment history.*/
function DeleteRepair({repair, repairs, setRepairs, toggle, buttonText}) {
    const handleDelete = (event) => {
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {
            method : "DELETE"
        }).then(response => response.json()).then(res => {  //Takes the sever response
            let repairsCopy = [...repairs]; //Makes a copy of the repairs array
            repairsCopy = repairsCopy.filter(rep => rep._id !== res.deletedItem._id);   //Removes the deleted repair from front end copy
            setRepairs(repairsCopy);    //Set repairs array to value of copy with right repair removed.
            if(toggle) {
                toggle();
            }
        });
    }
    if(buttonText) {
        return (
            <Button type = "button" color = "danger" onClick = {handleDelete}>{buttonText}</Button>
        )
    } else {
        return (
            <Button type = "button" color = "danger" onClick = {handleDelete} block>Delete</Button>
        )
    }
}

export default DeleteRepair;