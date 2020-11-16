import React from 'react';
import {Table} from 'reactstrap';
import UpdateUserPassword from './UpdateUserPassword';
import UpdatePhone from './UpdatePhone';

function SingleUser({users, setUsers, currentUser, setCurrentUser}) {
    const displayTableData =<tr key = {currentUser._id}>
        <td>{currentUser.Username}</td>
        <td>Technician</td>
        <td>{currentUser.Phone}</td>
    </tr>
    const displayTableDetails = <tr key = {currentUser._id + "details"}>
        <td colSpan = "3">
            <div className = "details">
            <UpdateUserPassword user = {currentUser} users = {users} setUsers = {setUsers}/>
            <UpdatePhone user = {currentUser} users = {users} setUsers = {setUsers} setCurrentUser = {setCurrentUser}/>
            </div>
        </td>
    </tr>
    return (
        <Table>
            <thead><tr><th>Username</th><th>Authorization Level</th><th>Phone Number</th></tr></thead>
            <tbody>
                {displayTableData}
                {displayTableDetails}
            </tbody>
        </Table>
    )
}

export default SingleUser;