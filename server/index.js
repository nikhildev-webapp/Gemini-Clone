import "dotenv/config";
import express from "express";
import { rateLimit } from "express-rate-limit";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const app = express();
const port = Number(process.env.PORT) || 3001;
const host = process.env.HOST?.trim() || "127.0.0.1";
const apiKey = process.env.GEMINI_API_KEY?.trim();
const genAI = apiKey ? new GoogleGenAI({ apiKey }) : null;
const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(serverDirectory, "..");
const distDirectory = path.join(projectDirectory, "dist");
const maxPromptLength = 12000;

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

const chatRateLimit = rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many messages were sent. Wait a minute before trying again.",
    retryable: true,
  },
});

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, geminiConfigured: Boolean(genAI) });
});

app.post("/api/chat", chatRateLimit, async (request, response) => {
  if (!genAI) {
    return response.status(503).json({
      error: "The server is missing GEMINI_API_KEY. Add it to the server environment and restart.",
      retryable: false,
    });
  }

  const prompt = typeof request.body?.prompt === "string"
    ? request.body.prompt.trim()
    : "";

  if (!prompt) {
    return response.status(400).json({
      error: "Enter a prompt before sending.",
      retryable: false,
    });
  }

  if (prompt.length > maxPromptLength) {
    return response.status(413).json({
      error: `Prompts must be ${maxPromptLength.toLocaleString()} characters or fewer.`,
      retryable: false,
    });
  }

  let result;
  const maxAttempts = 3;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      result = await genAI.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          temperature: 1,
          topP: 0.95,
          topK: 64,
          maxOutputTokens: 8192,
          responseMimeType: "text/plain",
        },
      });
      break;
    } catch (error) {
      const upstreamStatus = Number(error?.status);
      const temporaryFailure = upstreamStatus === 503;

      if (temporaryFailure && attempt < maxAttempts - 1) {
        const retryDelayMs = 1000 * (2 ** attempt);
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
        continue;
      }

      const status = Number.isInteger(upstreamStatus) &&
        upstreamStatus >= 400 &&
        upstreamStatus <= 599
        ? upstreamStatus
        : 502;
      const retryable = status === 429 || status === 503 || status >= 500;
      const message = status === 429
        ? "Gemini's API quota or rate limit was reached. Check this project's Gemini API usage and billing; for a per-minute limit, wait before trying again."
        : status === 503 || status >= 500
          ? "Gemini is temporarily busy or unavailable. Please try again in a moment."
          : status === 401 || status === 403
            ? "Gemini API access was denied. Check the server API key and its permissions."
            : status === 404
              ? "The configured Gemini model is unavailable for this API key."
              : "Gemini couldn't process the request. Check the prompt and try again.";

      console.error(`Gemini API request failed with status ${status}.`);
      if (status === 503) {
        response.set("Retry-After", "2");
      }
      return response.status(status).json({ error: message, retryable });
    }
  }

  if (typeof result?.text !== "string" || !result.text.trim()) {
    return response.status(502).json({
      error: "Gemini returned an empty response. Please try again.",
      retryable: true,
    });
  }

  return response.json({ text: result.text });
});

app.use(express.static(distDirectory));
app.get(/^(?!\/api\/).*/, (_request, response, next) => {
  response.sendFile(path.join(distDirectory, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);

  const status = Number(error.status);
  const isClientError = status === 400 || status === 413;
  const safeStatus = isClientError ? status : 500;
  const message = status === 413
    ? "The request body is too large."
    : status === 400
      ? "The request body must be valid JSON."
      : "The server could not complete the request.";

  if (safeStatus === 500) {
    console.error("Unhandled Gemini server error.");
  }

  return response.status(safeStatus).json({
    error: message,
    retryable: safeStatus === 500,
  });
});

app.listen(port, host, () => {
  console.log(`Gemini server listening on ${host}:${port}.`);
});
