import React, { useState } from 'react';
export default function Login({onLogin}){
  const [email,setEmail] = useState('');
  const [pwd,setPwd] = useState('');
  return (
    <div className="login-wrap">
      <div className="login-card panel">
        <div className="brand">
          <div className="circle"><img src="/frazzo-logo.png" alt="logo"/></div>
          <div style={{marginTop:8,color:'#fff',fontWeight:700}}>Frazzo Media</div>
        </div>
        <div className="login-body">
          <h2>Welcome to Frazzo Media Agent</h2>
          <p className="muted">Your AI marketing partner. Sign in to continue.</p>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={pwd} onChange={e=>setPwd(e.target.value)} style={{marginTop:8}} />
          <div style={{display:'flex',gap:8,alignItems:'center'}}>
            <button onClick={onLogin}>Sign in</button>
            <button style={{background:'transparent',border:'1px solid rgba(255,255,255,0.04)',color:'#9aa4c0'}}>Register</button>
          </div>
        </div>
      </div>
    </div>
  );
}