import React, {useEffect} from 'react';
import {Table} from 'reactstrap';
import UpdateUserPassword from './UpdateUserPassword';
import UpdateAuthority from './UpdateAuthority';
import RemoveUsers from './RemoveUsers';

function UsersTable({users, setUsers, currentUser}) {
    const displayTableData = users.map((item, index) => {
        let renderPriority = (item.Priority === 1) ? "Admin" : "Technician";
        if(item._id !== currentUser._id) {
            return(
                <tr key = {index}><td>{item.Username}</td><td>{renderPriority}</td>
                <td><UpdateUserPassword user = {item} users = {users} setUsers = {setUsers}/></td>
                <td><UpdateAuthority user = {item} users = {users} setUsers = {setUsers}/></td>
                <td><RemoveUsers user = {item} users = {users} setUsers = {setUsers}/></td></tr>
            )
        }
        else {
            return(
                <tr key = {index}><td>{item.Username}</td><td>{renderPriority}</td>
                <td><UpdateUserPassword user = {item} users = {users} setUsers = {setUsers}/></td>
                <td>Cannot demote self</td>
                <td>Cannot delete self</td></tr>
            )
        }
    });
    
    return (
        <Table>
            <thead><tr><th>Username</th><th>Authorization</th><th>Update Password</th>
            <th>Update Authority</th><th>Delete User</th></tr></thead>
            {displayTableData}
        </Table>
    )
}

export default UsersTable;