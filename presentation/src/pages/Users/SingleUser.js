import React, {useEffect} from 'react';
import {Table} from 'reactstrap';
import UpdateUserPassword from './UpdateUserPassword';

function SingleUser({users, setUsers, currentUser}) {
    const displayTableData =<tr key = {currentUser._id}><td>{currentUser.Username}</td><td>Technician</td>
        <td><UpdateUserPassword user = {currentUser} users = {users} setUsers = {setUsers}/></td></tr>
    
    return (
        <Table>
            <thead><tr><th>Username</th><th>Authorization Level</th><th>Change User's Password</th></tr></thead>
            {displayTableData}
        </Table>
    )
}

export default SingleUser;