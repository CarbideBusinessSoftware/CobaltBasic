import React from 'react';
import {Form, FormGroup, Label, Input} from 'reactstrap';
import "../../stylesheets/form.css";    //spacing styling for the radio buttons and labels

/* React functional component EditPriority
*param priority: the current level for the priority of the repair.
*param setPriority: a useState function that changes the value of priority.
*Returns a radio button form to change the value of priority before a repair is approved.*/
function EditPriority({priority, setPriority}) {
    return (
        <Form>
            <Label>Issue Severity</Label>
            <FormGroup inline>
                <Label className = "label">Low</Label>
                <Label className = "label">Medium</Label>
                <Label className = "label">High</Label>
            </FormGroup>
            <FormGroup>
                <FormGroup check inline className = "radio-button">
                    <Label check>
                        <Input type = "radio" name = "radio1" required onChange = {() => setPriority(1)} checked = {priority === 1}/>
                        1
                    </Label>
                </FormGroup>
                <FormGroup check inline className = "radio-button">
                    <Label check>
                        <Input type = "radio" name = "radio1" required onChange = {() => setPriority(2)} checked = {priority === 2}/>
                        2
                    </Label>
                </FormGroup>
                <FormGroup check inline className = "radio-button">
                    <Label check>
                        <Input type = "radio" name = "radio1" required onChange = {() => setPriority(3)} checked = {priority === 3}/>
                        3
                    </Label>
                </FormGroup>
                <FormGroup check inline className = "radio-button">
                    <Label check>
                        <Input type = "radio" name = "radio1" required onChange = {() => setPriority(4)} checked = {priority === 4}/>
                        4
                    </Label>
                </FormGroup>
                <FormGroup check inline className = "radio-button">
                    <Label check>
                        <Input type = "radio" name = "radio1" required onChange = {() => setPriority(5)} checked = {priority === 5}/>
                        5
                    </Label>
                </FormGroup>
            </FormGroup>
        </Form>
    )
}

export default EditPriority;