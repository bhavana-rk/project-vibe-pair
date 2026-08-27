# Developer Confessions Chat

An anonymous confession app for developers, with a context-aware AI chat companion for bugs, deadlines, imposter syndrome, and vibe-coding sessions.

## AI integration

The chat uses the OpenRouter API with the exact model `openai/gpt-4o-mini`. The browser sends the complete conversation history to the backend at `/chat`; the backend adds the API key and forwards that history to OpenRouter.

The API call belongs on the backend because a browser request exposes its JavaScript and network headers to every visitor. Keeping the key in the server environment prevents visitors from copying it and using your OpenRouter credits directly.

### Fallback provider

If OpenRouter runs out of credits, I would switch to the Gemini API. The two code changes would be replacing the OpenRouter URL and authorization headers with Gemini's request format, and changing the request body/response parsing to Gemini's `contents` and `candidates` format; the frontend conversation logic would stay the same.

## Run locally

```bash
cd backend
npm install
npm start
```

Then open `frontend/index.html` in a browser or through Live Server. Put your real key in `backend/.env` before sending a chat message. The committed `backend/.env.example` documents the required variables, while `.env` is ignored by git.

## Existing API endpoints

- GET /api/v1/confessions
- POST /api/v1/confessions
- GET /api/v1/confessions/:id
- GET /api/v1/confessions/category/:cat
- DELETE /api/v1/confessions/:id

## Deployment

### Live Deployment

- Frontend: Pending deployment to Netlify or Vercel
- Backend: Pending deployment to Render

For Render, use build command `cd backend && npm install`, start command `cd backend && npm start`, and set `OPENROUTER_API_KEY` in the service environment variables. After deployment, update the frontend fetch URL in `frontend/index.html` from `http://localhost:3000/chat` to the Render `/chat` URL, then deploy the `frontend/` folder.

## Port

The backend listens on port `3000` by default and accepts an optional `PORT` environment variable.
