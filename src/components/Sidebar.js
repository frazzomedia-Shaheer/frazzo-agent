import React from 'react';
export default function Sidebar({onNavigate}){
  return (
    <aside className="sidebar panel">
      <div className="logo"><div className="circle"><img src="/frazzo-logo.png" alt="logo"/></div><div style={{marginLeft:8}}>Frazzo</div></div>
      <div className="nav">
        <button onClick={()=>onNavigate('dashboard')}>Dashboard</button>
        <button onClick={()=>onNavigate('ai')}>AI Hub</button>
        <button onClick={()=>onNavigate('leads')}>Lead Finder</button>
        <button onClick={()=>onNavigate('finance')}>Finance</button>
        <button onClick={()=>onNavigate('proposal')}>Proposal Generator</button>
        <button onClick={()=>onNavigate('admin')}>Admin Panel</button>
        <button onClick={()=>onNavigate('onboard')}>Onboarding</button>
      </div>
    </aside>
  );
}