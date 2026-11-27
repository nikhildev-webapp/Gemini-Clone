export class GeminiApiError extends Error {
  constructor(message, { retryable = false, status = 0 } = {}) {
    super(message);
    this.name = "GeminiApiError";
    this.retryable = retryable;
    this.status = status;
  }
}

async function run(prompt) {
  const cleanedPrompt = typeof prompt === "string" ? prompt.trim() : "";
  if (!cleanedPrompt) {
    throw new GeminiApiError("Enter a prompt before sending.");
  }

  let response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: cleanedPrompt }),
    });
  } catch {
    throw new GeminiApiError(
      "Couldn't reach the Gemini server. Check that the app server is running and try again.",
      { retryable: true }
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new GeminiApiError(
      "The Gemini server returned an invalid response. Please try again.",
      { retryable: response.status >= 500, status: response.status }
    );
  }

  if (!response.ok) {
    throw new GeminiApiError(
      typeof payload.error === "string"
        ? payload.error
        : "Gemini couldn't complete the request. Please try again.",
      {
        retryable: payload.retryable === true,
        status: response.status,
      }
    );
  }

  if (typeof payload.text !== "string" || !payload.text.trim()) {
    throw new GeminiApiError("Gemini returned an empty response. Please try again.", {
      retryable: true,
      status: response.status,
    });
  }

  return payload.text;
}

export default run;
