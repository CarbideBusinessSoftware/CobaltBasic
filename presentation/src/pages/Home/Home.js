import React from 'react';
import PriorityWigit from './PriorityWigit';
import {Card, CardDeck} from 'reactstrap';
import AddNewEquipment from "../Equipment/AddNewEquipment";
import AddNewUser from '../Users/AddNewUser';
import AddNewIssue from '../Repairs/AddNewIssue';
import '../../stylesheets/pagecontent.css';

function Home({users, setUsers, currentUser, equipment, setEquipment, repairs, setRepairs, repairModal, setRepairToggle}) {


  let displayAddUserWidgit = currentUser.Priority === 1 ? 
    <AddNewUser users = {users} setUsers = {setUsers} widget = {true}/>
    : <div>Login as admin to add users</div>

  let displayAddEquipmentWidgit = currentUser.Priority === 1 ? 
    <AddNewEquipment equipmentList = {equipment} setEquipment = {setEquipment} widget = {true}/>
    : <div>Login as admin to add equipment</div>

  return (
    <div className = "pagecontent">
      <AddNewIssue repairs = {repairs} setRepairs = {setRepairs} equipment = {equipment} 
        startUpOpen = {repairModal} setRepairToggle = {setRepairToggle}/>
      <CardDeck className = "home-card-deck">
        <Card className = "repair-card mr-0">
          <PriorityWigit type = "Repairs"/>
        </Card>
        <Card className = "pm-card m-0">
          <PriorityWigit type = "PMs"/>
        </Card>
      </CardDeck>
      <CardDeck className = "home-card-button-deck">
        <Card className = "card-left mr-0">
          {displayAddEquipmentWidgit}
        </Card>
        <Card className = "card-right m-0">
          {displayAddUserWidgit}
        </Card>
      </CardDeck>
    </div>
  );
}

export default Home;
