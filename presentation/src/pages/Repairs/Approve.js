import React from 'react';
import {Button} from 'reactstrap';

function Approve({repair, repairs, setRepairs, priority}) {
    const handleApprove = (event) => {
        event.preventDefault();
        const approvalRequest = {
            Approved : true,
            Priority : priority
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {
            method : "PATCH",
            headers : {"Content-Type" : "application/json"},
            body : JSON.stringify(approvalRequest)
        }).then(response => response.json()).then(res => {
            let repairsCopy = [...repairs];
            repairsCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    repairsCopy[index] = res.modifiedItem;
                }
            });
            setRepairs(repairsCopy);
        });
    }
    return (
        <Button className = "details-btn" color = "primary" onClick = {handleApprove} >Approve</Button>
    )
}

export default Approve;