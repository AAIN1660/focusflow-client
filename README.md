# FocusFlow Client

React + Vite + Tailwind frontend for the FocusFlow task manager.

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_URL=http://localhost:3001` in `.env`. Start the API server first.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import at [vercel.com](https://vercel.com).
3. Set environment variable: `VITE_API_URL` = your Railway API URL (e.g. `https://your-api.railway.app`).
4. Deploy.

Ensure the API `CLIENT_URL` matches your Vercel frontend URL for CORS and cookies.
