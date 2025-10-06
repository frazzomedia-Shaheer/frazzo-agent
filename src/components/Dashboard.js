import React from 'react';
export default function Dashboard(){
  return (
    <div className="panel">
      <h2>Overview</h2>
      <p style={{color:'#9aa4c0'}}>Welcome to Frazzo Media Agent — dynamic dashboard with AI integrations.</p>
      <div style={{marginTop:12}} className="grid">
        <div className="col-8 panel">
          <h3>Active Clients & Projects</h3>
          <ul><li>Client A — $1200 / week</li><li>Client B — $800 / week</li></ul>
        </div>
        <div className="col-4 panel">
          <h3>Quick Stats</h3>
          <div className="stat">$12,400</div>
          <div style={{color:'#9aa4c0'}}>Monthly Revenue</div>
        </div>
      </div>
    </div>
  );
}