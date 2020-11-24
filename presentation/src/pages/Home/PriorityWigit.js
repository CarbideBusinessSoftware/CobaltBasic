import React, {useState, useCallback, useEffect} from 'react';
import "../../stylesheets/PriorityWigit.css";
import {ListGroup, ListGroupItem, CardHeader, CardBody} from 'reactstrap';
import {displayDate} from "../../config/dateDisplay";

function PriorityWigit({type}) {
  const [priorities, setPriorities] = useState([]);

  const getPriorityItems = useCallback(() => {
    let requestType = type === "Repairs" ? "repairs" : "maintenance";
    fetch(`${process.env.REACT_APP_API_URL}/api/${requestType}`)
    .then(response => response.json()).then(pri => setPriorities(pri));
  }, [type]);

  useEffect(() => {
    getPriorityItems();
  }, [getPriorityItems]);

  let displayPriority;
  if(type === "Repairs") {
    displayPriority = priorities.sort((a, b) => b.Priority - a.Priority).map((action, index) => {
      if(index < 5) {
        let date = `Date Submitted: ${displayDate(action.Date_Submitted)}`;
        let work = `${action.Machine_ID}: ${action.Problem}` 
        return (
          <ListGroupItem key={action._id}>
            <ul>
              <li>{work}</li>
              <li>{date}</li>
            </ul>
          </ListGroupItem>
        );
      } else {
        return null;
      }
    });
  } else {
    displayPriority = priorities.sort((a, b) => new Date(a.Date_Scheduled) - new Date(b.Date_Scheduled)).map((action, index) => {
      if(index < 5) {
        let date = `Scheduled for ${displayDate(action.Date_Scheduled)}`;
        let PMItems = action.PM_Items.map((step, index) => {
          if(index === 0) {
            return `${step}`;
          } else if (index === action.PM_Items.length -1) {
            return ` ${step}.`;
          } else {
            return ` ${step}`;
          }
           
        });
        let work = `${action.Machine_ID}: ${PMItems}`;
        return (
          <ListGroupItem key={action._id}>
            <ul>
              <li>{work}</li>
              <li>{date}</li>
            </ul>
          </ListGroupItem>
        );
      } else {
        return null;
      }
    });
  }

  return (
    <div className="Priority">
        <CardHeader>
          <h3 className = "priority-header-content">
            {priorities.length} {type}
          </h3>
        </CardHeader>
        <CardBody>
          <ListGroup>
            {displayPriority}
          </ListGroup>
        </CardBody>
    </div>
  );
}

export default PriorityWigit;