# Gemini AI Assistant

A responsive Gemini chat interface built with React and Vite. Gemini requests are made by a Node server using the Gemini 3.8 Flash model; the API key is never sent to the browser.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `GEMINI_API_KEY` in `.env` to a Gemini API key created for your Google AI Studio project.
4. Start the frontend and API server with `npm run dev`.

The Google Cloud project ID shown in project details is not an API key. Keep `.env` out of source control; it is ignored by Git.

For production, set `GEMINI_API_KEY` as a server-side secret and run `npm run build` followed by `npm start`. Set `HOST=0.0.0.0` if your hosting platform requires the server to bind to its network interface. Do not add a `VITE_` prefix to the key: Vite publishes those variables in the browser bundle.

If a key was previously configured with a `VITE_` prefix, revoke it in Google AI Studio and replace it with a new server-side key; previously built client bundles may have exposed it.

Temporary Gemini 503 responses are retried twice with bounded exponential backoff. Gemini 429 quota/rate-limit responses are returned without an automatic retry to avoid consuming more quota; check the project's Gemini API usage and billing. The chat API is limited to 20 requests per minute per IP.

## Validation

- `npm run lint`
- `npm run build`
