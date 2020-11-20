import React from 'react';
import {Button} from 'reactstrap';

/* functional component DeleteRepair
*param repair: The specific repair to be deleted
*param repairs: The full array of repairs, which will be edited once the repair is closed
*param setRepairs: A useState function that will update the value of repairs
*param toggle: A function to close the editRepairs modal if button is clicked inside the modal.
*param buttonText: An alternate name to display on the button. If undefined, the button will be labeled "Delete"
*returns a button that will delete the repair without writing to the equipment history.*/
function DeleteRepair({repair, repairs, setRepairs, toggle, buttonText}) {
    const handleDelete = (event) => {   //handleDelete is called when button is pressed
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {
            method : "DELETE"   //send delete request to repairs api
        }).then(response => response.json()).then(res => {  //Takes the sever response
            let repairsCopy = [...repairs]; //Makes a copy of the repairs array
            repairsCopy = repairsCopy.filter(rep => rep._id !== res.deletedItem._id);   //Removes the deleted repair from front end copy
            setRepairs(repairsCopy);    //Set repairs array to value of copy with right repair removed.
            if(toggle) {    //If you clicked the delete button in the editRepair modal
                toggle();   //close that editRepair modal
            }
        });
    }
    if(buttonText) {    //If a unique name was given in the params then use it.
        return (
            <Button type = "button" color = "danger" onClick = {handleDelete}>{buttonText}</Button>
        )
    } else {    //Otherwise, use the default button name of 'Delete'
        return (
            <Button type = "button" color = "danger" onClick = {handleDelete} block>Delete</Button>
        )
    }
}

export default DeleteRepair;