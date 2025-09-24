import React, { useState } from 'react'
import TicketForm from './components/TicketForm';
import TicketDisplay from './components/TicketDisplay';

const App = () => {
  const [ticketData ,setTicketData] = useState(null);
  const [showTicket ,setshowTicket] = useState(false);

  const handleGenerateTicket =(data)=>{
    setTicketData(data);
    setshowTicket(true);
  };

  const handleBacktoForm =()=>{
    setshowTicket(false);
    setTicketData(null);
  }
  return (
    <div className='min-h-screen bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 relative
     overflow-hidden'>
    {/* BackGround*/}
    <div className='absolute inset-0'>
        <div className='absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-purple-500/10 rounded-full blur-3xl'></div>
        <div className='absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-purple-10 to-pink-500/10 rounded-full blur-3xl'></div>
        <div className='absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/s to-purple-500/5 rounded-full blur-3xl'></div>
      </div>

      {/*Grid Pattern overLay*/}
      <div className="absolute inset-0"></div>


      <div className="relative z-10">
      {!showTicket ? (
        <TicketForm onGenerateTicket={handleGenerateTicket} />
       ) : (
        <TicketDisplay ticketData={ticketData} onBack={handleBacktoForm}/>
      )}
          </div>
      </div>
  );
}

export default App;