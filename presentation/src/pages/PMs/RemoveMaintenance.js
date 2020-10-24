import React from 'react';
import {Button} from 'reactstrap';

function RemoveMaintenance({request, prevent, setPrevent}) {
    const handleDelete = (event) => {
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/maintenance/${request._id}`, {
            method : "DELETE"
        }).then(response => response.json()).then(res => {
            let preventCopy = [...prevent];
            console.log("prevent copy before: ", preventCopy);
            preventCopy = preventCopy.filter(mainten => mainten._id !== res.deletedItem._id);
            console.log("prevent copy after: ", preventCopy);
            setPrevent(preventCopy);
        });
    }
    return (
        <Button color = "danger" onClick = {handleDelete} block>Delete</Button>
    )
}

export default RemoveMaintenance;