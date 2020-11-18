import React, {useState} from 'react';
import {Form, Button, Input} from 'reactstrap';
import "../../stylesheets/progress.css";

function RepairsProgress({repairs, setRepairs, currentRepair, currentUser}) {
    const [Desc, setDesc] = useState("");

    const handleEdit = (event) => {
        event.preventDefault();
        const nextProgressItem = {
            Submitter : currentUser.Username,
            Desc
        }
        let repairCopy = Object.assign({}, currentRepair);
        delete repairCopy._id;
        repairCopy.Progress.push(nextProgressItem);
        fetch(`${process.env.REACT_APP_API_URL}/api/repairs/${currentRepair._id}`, {
            method : "PATCH",
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify(repairCopy)
        }).then(response => response.json()).then(res => {
            let repairsCopy = [...repairs];
            repairsCopy.forEach((item, index) => {
                if(item._id === res.modifiedItem._id) {
                    repairsCopy[index] = res.modifiedItem;
                }
            });
            setRepairs(repairsCopy);
            setDesc("");
        });
    }

    let displayProgressItems = currentRepair.Progress.map((action, index) => {
        return (
            <div key = {index} className = 'progress-item'>{action.Submitter}: {action.Desc}</div>
        )
    });

    let progressItemContainer = currentRepair.Progress.length > 0 ?
        <div className = "progress-items">
            {displayProgressItems}
        </div>
        : null;

    let displayForm = (currentUser.Priority === 1 || currentUser.Priority === 0) ? 
        <Form className = "progress-form" onSubmit = {handleEdit}>
            <Input className = "progress-input" type = "textarea" placeholder = "Add progress description" 
                value = {Desc} onChange = {({target}) => setDesc(target.value)} required/>
            <Button className = "progress-button" color = "primary" block>Add Progress</Button>
        </Form>
        : null;

    return (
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