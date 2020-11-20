import React from 'react';
import {Button} from 'reactstrap';

/* React Functional component Approve
*param repair: an object representing the repair pending approval.
*param repairs: an array containing all active and pending repairs.
*param setRepairs: a useState hook function to change the value of the above repairs array
*param priority: the priority level assigned to the repair, which starts at the equipment's priority level
    but can be changed by the EditPriority component.
*Returns a button that when pressed, sends a patch request to the server to approve a repair with a 
    potentially updated priority level. Once approved, the request will be added to the active
    repairs table which will allow for progress tracking and final submission.*/ 
function Approve({repair, repairs, setRepairs, priority}) {
    const handleApprove = (event) => {  //Function handleApprove reaches out to server to update values of repair request
        event.preventDefault();
        const approvalRequest = {   //Object to send to server with values to update.
            Approved : true,        //Repair is now approved to work on
            Priority : priority     //Priority value may be changed by EditPriority or EditIssue
        }
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${repair._id}`, {   //Connect to server
            method : "PATCH",   //Make a patch request
            headers : {"Content-Type" : "application/json"},    //Let the server know the content will be in JSON format
            body : JSON.stringify(approvalRequest)  //send the object stringified
        }).then(response => response.json()).then(res => {  //Once you get the response, turn the response back into an object
            let repairsCopy = [...repairs];     //Copy the array of repairs, allowing us to properly edit it with a React state update
            repairsCopy.forEach((item, index) => {  //find the right repair in the array and update the value 
                if(item._id === res.modifiedItem._id) { //Use the _id value to find the right repair
                    repairsCopy[index] = res.modifiedItem;  //Replace value of repair with response from server
                }
            });
            setRepairs(repairsCopy);    //Use React hook to update the state of the repairs array
        });
    }   
    //Return the button that, when clicked, will activate the handleApprove function
    return (
        <Button className = "details-btn" color = "primary" onClick = {handleApprove} >Approve</Button>
    )
}

export default Approve;