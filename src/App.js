import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AIHub from './components/AIHub';
import LeadFinder from './components/LeadFinder';
import FinancePanel from './components/FinancePanel';
import ProposalGenerator from './components/ProposalGenerator';
import AdminPanel from './components/AdminPanel';
import Onboarding from './components/Onboarding';
import Login from './components/Login';

export default function App(){
  const [view, setView] = useState('dashboard');
  const [isAuth, setIsAuth] = useState(false);
  return (
    <div className="app-root">
      <div className="bg-animated" aria-hidden="true"></div>
      {!isAuth ? (
        <Login onLogin={()=>setIsAuth(true)} />
      ) : (
        <>
          <Sidebar onNavigate={setView} />
          <main className="main-area">
            <header className="topbar"><div style={{display:'flex',alignItems:'center',gap:12}}><img src="/frazzo-logo.png" alt="logo" style={{width:44,height:44}}/><h1>Frazzo Media Agent</h1></div></header>
            <section className="content">
              {view==='dashboard' && <Dashboard />}
              {view==='ai' && <AIHub />}
              {view==='leads' && <LeadFinder />}
              {view==='finance' && <FinancePanel />}
              {view==='proposal' && <ProposalGenerator />}
              {view==='admin' && <AdminPanel />}
              {view==='onboard' && <Onboarding />}
            </section>
          </main>
        </>
      )}
    </div>
  );
}