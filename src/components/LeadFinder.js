import React, { useState } from 'react';
export default function LeadFinder(){
  const [query,setQuery] = useState('');
  return (
    <div className="panel">
      <h2>Lead Finder</h2>
      <p style={{color:'#9aa4c0'}}>Type a business + location (e.g. "restaurant tampa") to search leads. This demo shows a placeholder — integrate external lead APIs or upload CSV to populate.</p>
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. restaurant tampa" style={{width:'100%',padding:10,borderRadius:8,marginTop:8}} />
      <button style={{marginTop:8}}>Search (placeholder)</button>
      <div style={{marginTop:12,color:'#9aa4c0'}}>Results will appear here after connecting a lead-data provider (e.g. Apollo, Clearbit, Google Places + enrichment APIs).</div>
    </div>
  );
}