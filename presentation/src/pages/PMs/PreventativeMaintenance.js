import React, {useState} from 'react';
import {Card, CardDeck} from 'reactstrap';
import AddNewMaintenance from './AddNewMaintenance';
import MaintenanceTable from './MaintenanceTable';
import '../../stylesheets/pagecontent.css';

function PreventativeMaintenance({equipment, setEquipment, currentUser}) {
  const [prevent, setPrevent] = useState([]);
  
  const displayAddBtn = (currentUser.Priority === 0 || currentUser.Priority === 1) ?
    <Card>
      <AddNewMaintenance prevent = {prevent} setPrevent = {setPrevent} equipment = {equipment} 
        setEquipment = {setEquipment} currentUser = {currentUser}/>
    </Card>
    : null;
  
    return (
    <div className="pagecontent">
      {displayAddBtn}
      <CardDeck className = "mr-0">
        <Card className = "mr-0">
          <MaintenanceTable prevent = {prevent} setPrevent = {setPrevent} equipment = {equipment} 
            setEquipment = {setEquipment} currentUser = {currentUser}/>
        </Card>
      </CardDeck>
    </div>
  );
}

export default PreventativeMaintenance;