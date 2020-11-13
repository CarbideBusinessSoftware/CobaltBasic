import React from 'react';
import {Button} from 'reactstrap';

function RemoveUsers({user, users, setUsers}) {
    const handleDelete = (event) => {
        event.preventDefault();
        fetch(`${process.env.REACT_APP_API_URL}/api/users/${user._id}`, {
            method : "DELETE"
        }).then(response => response.json()).then(res => {
            let usersCopy = [...users];
            usersCopy = usersCopy.filter(u => u._id !== res.deletedItem._id);
            setUsers(usersCopy);
        });
    }
    return (
        <Button className = "details-btn" color = "danger" onClick = {handleDelete}>Delete User</Button>
    )
}

export default RemoveUsers;