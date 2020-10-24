import React from 'react';
import {Button} from 'reactstrap';

function CloseRepair({repair, repairs, setRepairs, toggle}) {
    const handleDelete = (event) => {
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {
            method : "DELETE"
        }).then(response => response.json()).then(res => {
            let repairsCopy = [...repairs];
            repairsCopy = repairsCopy.filter(rep => rep._id !== res.deletedItem._id);
            setRepairs(repairsCopy);
            toggle();
        });
    }
    return (
        <Button type = "button" color = "danger" onClick = {handleDelete} block>Delete</Button>
    )
}

export default CloseRepair;