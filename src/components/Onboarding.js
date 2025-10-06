import React from 'react';
export default function Onboarding(){
  return (
    <div className="panel">
      <h2>Welcome to Frazzo Agent</h2>
      <ol>
        <li>Connect Firebase by creating .env.local from .env.local.template</li>
        <li>Add API keys for AI providers in Vercel Environment Variables</li>
        <li>Use AI Hub to generate images, videos and scripts</li>
      </ol>
    </div>
  );
}