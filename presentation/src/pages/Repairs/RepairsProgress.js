import React, {useState} from 'react';
import {Form, Button, Input} from 'reactstrap';
import "../../stylesheets/progress.css";    //Styling instructions for the progress bar.
/* React functional component RepairsProgress
*param repairs: an array of all repairs.
*param setRepairs: a useState function to change the state/value of repairs/
*param currentRepair: an object describing the repair to display and update the progress of.
*param currentUser: an object describing the user currently logged in.
*Returns several divs that contain progress prompts and a form to add more progress prompts.*/
function RepairsProgress({repairs, setRepairs, currentRepair, currentUser}) {
    const [Desc, setDesc] = useState("");   //form input by user

    const handleEdit = (event) => { //Function called when progress form is submitted
        event.preventDefault(); //Prevent default html page loading when a button is clicked
        const nextProgressItem = {  //Object to add to progress array
            Submitter : currentUser.Username,
            Desc
        }
        let repairCopy = Object.assign({}, currentRepair);  //copy the current repair object
        delete repairCopy._id;  //remove _id because server patch requests cannot have _id values in them.
        repairCopy.Progress.push(nextProgressItem); //add new progress object to repair's progress array
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${currentRepair._id}`, {
            method : "PATCH",   //Send repairs api a patch request
            headers : {'Content-Type' : 'application/json'},    //let server know the request is coming in a JSON object
            body: JSON.stringify(repairCopy)    //turn the JSON object into a string so it can be sent out
        }).then(response => response.json()).then(res => {  //turn the string response into a JSON object we can read
            let repairsCopy = [...repairs]; //copy the repairs array to properly update the state
            repairsCopy.forEach((item, index) => {  //look for the changed repair
                if(item._id === res.modifiedItem._id) {
                    repairsCopy[index] = res.modifiedItem;  //Assign the repair the changed value provided by the server's response
                }
            });
            setRepairs(repairsCopy);    //Assign the state of repairs the modified copy.
            setDesc("");    //clear out the form for additional user input.
        });
    }

    let displayProgressItems = currentRepair.Progress.map((action, index) => {  //display each progress message
        return (
            <div key = {index} className = 'progress-item'>{action.Submitter}: {action.Desc}</div>
        )
    });

    let progressItemContainer = currentRepair.Progress.length > 0 ? //If there is at least one progress object, put it inside a container
        <div className = "progress-items">
            {displayProgressItems}
        </div>
        : null; //If there are no progress items, return nothing instead of an empty container

    let displayForm = (currentUser.Priority === 1 || currentUser.Priority === 0) ? //If there is a logged in user, display a form to add more progress
        <Form className = "progress-form" onSubmit = {handleEdit}>
            <Input className = "progress-input" type = "textarea" placeholder = "Add progress description" 
                value = {Desc} onChange = {({target}) => setDesc(target.value)} required/>
            <Button className = "progress-button" color = "primary" block>Add Progress</Button>
        </Form>
        : null; //If the user is logged out, don't allow them to access the form

    return (    //return the RepairProgress component
        <>
            <div className = 'progress-problem'>{currentRepair.Submitter}: {currentRepair.Problem}</div>
            <h3 className = 'progress-header'>Progress</h3>
            <div className = 'progress-area'>
                {progressItemContainer}
                {displayForm}
            </div>   
        </>
    )
}

export default RepairsProgress;