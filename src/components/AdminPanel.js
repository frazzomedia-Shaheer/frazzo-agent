import React from 'react';
export default function AdminPanel(){
  return (
    <div className="panel">
      <h2>Admin Panel</h2>
      <p style={{color:'#9aa4c0'}}>Invite employees and manage roles (placeholder). This connects to Firebase Authentication and Firestore in production.</p>
      <div className="panel">
        <h4>Invite user</h4>
        <input placeholder="Email address" />
        <select><option>Manager</option><option>Editor</option><option>Viewer</option></select>
        <button>Invite</button>
      </div>
    </div>
  );
}