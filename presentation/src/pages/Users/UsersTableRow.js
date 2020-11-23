import React, {useState} from 'react';
import UpdateUserPassword from './UpdateUserPassword';
import UpdateAuthority from './UpdateAuthority';
import UpdatePhone from './UpdatePhone';
import RemoveUsers from './RemoveUsers';
import '../../stylesheets/tabledetails.css';

function UsersTableRow({index, item, users, setUsers, currentUser}) {
    const [viewDetails, setViewDetails] = useState(false);  //When true, details of a User will display. When false, details will be hidden

    let details;
    if(viewDetails && item._id !== currentUser._id) {
        details = <tr className = "details-row" key = {index + "detailsNotYou"}>
            <td colSpan = "3">
                <div className = "details">
                    <UpdatePhone user = {item} users = {users} setUsers = {setUsers}/>
                    <UpdateUserPassword user = {item} users = {users} setUsers = {setUsers}/>
                    <UpdateAuthority user = {item} users = {users} setUsers = {setUsers}/>
                    <RemoveUsers user = {item} users = {users} setUsers = {setUsers}/>
                </div> 
            </td>
        </tr>
    } else if(viewDetails) {
        details = <tr className = "details-row" key = {index + "detailsAboutYou"}>
            <td colSpan = "3">
                <div className = "details">
                    <UpdatePhone user = {item} users = {users} setUsers = {setUsers}/>
                    <UpdateUserPassword user = {item} users = {users} setUsers = {setUsers}/>
                    <div className = "details-statement">Cannot demote self</div>
                    <div className = "details-statement">Cannot delete self</div>
                </div>
            </td>
        </tr>
    }
    let renderPriority = (item.Priority === 1) ? "Admin" : "Technician";
    return(
        <>
            <tr key = {index + "visibleRow"} onClick = {() => setViewDetails(!viewDetails)}>
                <td>{item.Username}</td>
                <td>{renderPriority}</td>
                <td>{item.Phone}</td>
            </tr>
            {details}
        </>
    );
}

export default UsersTableRow;