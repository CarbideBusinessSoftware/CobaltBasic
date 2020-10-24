import React, {useState} from 'react';
import PriorityWigit from './PriorityWigit';
import {Card, CardDeck} from 'reactstrap';
import AddNewEquipment from "../Equipment/AddNewEquipment";
import AddNewUser from '../Users/AddNewUser';
import AddNewIssue from '../Repairs/AddNewIssue';
import '../../stylesheets/pagecontent.css';

function Home({users, setUsers, currentUser, equipment, setEquipment, repairs, setRepairs, repairModal, setRepairToggle}) {


  let displayAddUserWidgit = currentUser.Priority === 1 ? <AddNewUser users = {users} setUsers = {setUsers}/>
    : <div>Login as admin to add users</div>

  let displayAddEquipmentWidgit = currentUser.Priority === 1 ? <AddNewEquipment equipmentList = {equipment} setEquipment = {setEquipment}/>
    : <div>Login as admin to add equipment</div>

  return (
    <div className = "pagecontent">
      <AddNewIssue repairs = {repairs} setRepairs = {setRepairs} equipment = {equipment} 
        startUpOpen = {repairModal} setRepairToggle = {setRepairToggle}/>
      <CardDeck className = "CardDeck">
        <Card><PriorityWigit type = "Repairs"/></Card>
        <Card><PriorityWigit type = "Preventative Maintenance"/></Card>
      </CardDeck>
      <CardDeck className = "CardDeck">
        <Card>{displayAddEquipmentWidgit}</Card>
        <Card>{displayAddUserWidgit}</Card>
      </CardDeck>
    </div>
  );
}

export default Home;
