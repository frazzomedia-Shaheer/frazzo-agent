# Frazzo Media Agent (final - branded)

## What this package contains
- React app with branded dark theme and animated background.
- Integrated logo at `public/frazzo-logo.png` and favicon.
- Firebase integration file: `src/firebase.js` (reads config from environment variables)
- `.env.local.template` with variable names (do NOT commit real keys to GitHub)

## Quick start (local)
1. Copy `.env.local.template` to `.env.local` and fill in your Firebase keys.
2. Install dependencies: `npm install`
3. Start locally: `npm start`

## Deploy to Vercel (GitHub)
1. Create a new GitHub repo and push this project (or upload files via GitHub UI).
2. On Vercel, import the GitHub repo and deploy (framework will be detected as Create React App).
3. Add environment variables in Vercel (same as `.env.local` keys) and redeploy.

## Notes about AI features
- AI tools in `src/components/AIHub.js` are placeholders that require external API keys (OpenAI, Replicate, etc.).
- Add those keys in Vercel Environment Variables and implement API calls in the code to connect real AI services.

## Security
- Do NOT commit real `.env.local` to GitHub. Use Vercel Environment Variables.