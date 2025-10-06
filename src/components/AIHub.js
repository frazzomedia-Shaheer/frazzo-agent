import React from 'react';
export default function AIHub(){
  return (
    <div className="panel">
      <h2>AI Hub</h2>
      <p style={{color:'#9aa4c0'}}>Launch AI tools for images, videos, scripts, and strategy. Each tool connects to external AI providers via API keys you supply in Settings.</p>
      <ul>
        <li>Image Generator (placeholder)</li>
        <li>Video Generator (placeholder)</li>
        <li>Script Writer</li>
        <li>Marketing Brief Generator</li>
        <li>Campaign Idea Generator</li>
      </ul>
      <div style={{marginTop:12}} className="panel">*Note: AI features require API keys (OpenAI/replicate/etc.) added to Vercel env vars.</div>
    </div>
  );
}