import { useState } from 'react'
import TudoList from './TudoList'
import './App.css'
import Lottery from './Lottery'
import Ticket from './Ticket';
import TicketNum from './TicketNum';

function App() {
  let winCondition = (ticket) =>{
    return ticket.every((num) => num === ticket[0]);
    // return sum(ticket) ===15;
    // return ticket[0] ===9;
  }
  
  return (
    <>
     {/* <TudoList /> */}
     <Lottery n={3} winCondition={winCondition}/>
   
    
      
    </>
  )
}

export default App
