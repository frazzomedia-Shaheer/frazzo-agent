import React, { useState } from 'react';
export default function ProposalGenerator(){
  const [client,setClient] = useState('');
  const [budget,setBudget] = useState('');
  const [proposal,setProposal] = useState('');
  const generate = ()=>{
    setProposal(`Proposal for ${client} — Budget: ${budget} USD.\nServices:\n- Social Media Management\n- Content Creation\n- Ads Management`);
  };
  return (
    <div className="panel">
      <h2>Proposal Generator</h2>
      <input placeholder="Client name" value={client} onChange={e=>setClient(e.target.value)} />
      <input placeholder="Budget" value={budget} onChange={e=>setBudget(e.target.value)} />
      <button onClick={generate}>Generate</button>
      <pre style={{whiteSpace:'pre-wrap',marginTop:12}}>{proposal}</pre>
    </div>
  );
}