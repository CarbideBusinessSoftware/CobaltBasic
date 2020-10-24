import React, {useState} from 'react';
import {Form, Button, Input, CardHeader, CardBody, CardFooter, ListGroup, ListGroupItem} from 'reactstrap';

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

    let displayProblem = (!currentRepair) ? null : 
        <ListGroupItem key = "Problem">{currentRepair.Submitter}: {currentRepair.Problem}</ListGroupItem>
    
    let displayProgressItems = (!currentRepair) ? null : currentRepair.Progress.map((action, index) => {
        return (
            <ListGroupItem key = {index}>{action.Submitter}: {action.Desc}</ListGroupItem>
        )
    });

    let displayHeader = (!currentRepair) ? 
        "Select a repair to view and add progress" 
        : `Progress of ${currentRepair.Machine_ID}`;

    let displayForm = (currentRepair && (currentUser.Priority === 1 || currentUser.Priority === 0)) ? 
           <CardFooter className = "progress-footer"><Form onSubmit = {handleEdit}>
                <Input type = "textarea" placeholder = "Add progress description" 
                    value = {Desc} onChange = {({target}) => setDesc(target.value)} required/>
                <Button color = "primary" block>Add Progress</Button>
            </Form></CardFooter>
        : null;

    return (
        <div className = 'repairsprogress'>
            <CardHeader className = "progress-header">{displayHeader}</CardHeader>
            <CardBody className = "progress-list">
                <ListGroup>
                    {displayProblem}
                    {displayProgressItems}
                </ListGroup>
            </CardBody>
            {displayForm}
        </div>
    )
}

export default RepairsProgress;