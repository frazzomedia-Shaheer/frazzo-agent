import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const sample = [{name:'Week1',rev:800},{name:'Week2',rev:1200},{name:'Week3',rev:900},{name:'Week4',rev:1400}];
export default function FinancePanel(){
  return (
    <div className="panel">
      <h2>Finance</h2>
      <p style={{color:'#9aa4c0'}}>Investments, profitability, software subscriptions and billing calendar.</p>
      <div style={{height:240}}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sample}><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="rev" stroke="#7c3aed" /></LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{marginTop:12}} className="panel">
        <h4>Subscriptions</h4>
        <ul>
          <li>Canva Pro — Purchased: 2024-06-01 — Expires: 2025-06-01</li>
          <li>Zapier — Purchased: 2023-12-15 — Expires: 2024-12-15</li>
        </ul>
      </div>
    </div>
  );
}