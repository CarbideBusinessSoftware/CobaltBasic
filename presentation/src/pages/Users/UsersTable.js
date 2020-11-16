import React from 'react';
import {Table} from 'reactstrap';
import UsersTableRow from "./UsersTableRow";

function UsersTable({users, setUsers, currentUser}) {
    const displayTableData = users.map((item, index) => {
        return(
        <UsersTableRow key = {index+"UserRow"} index = {index} item = {item} users = {users} setUsers = {setUsers} 
            currentUser = {currentUser}/>
        );
    });
    
    return (
        <Table hover>
            <thead>
                <tr>
                    <th>Username</th>
                    <th>Authorization</th>
                    <th>Phone Number</th>
                </tr>
            </thead>
            <tbody>
                {displayTableData}
            </tbody>
        </Table>
    )
}

export default UsersTable;