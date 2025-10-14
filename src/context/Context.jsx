import React, { createContext, useState } from "react";

export const Context = createContext();

export const AppProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState([]);
  const [showResult, setShowResult] = useState(false); // boolean or string
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Simulated "send" function — replace this with real API call (Gemini) when ready.
  const onSent = async () => {
    if (!input || input.trim() === "") return;

    const prompt = input.trim();
    setRecentPrompt((p) => [prompt, ...p].slice(0, 10));
    setLoading(true);
    setShowResult(true);
    setResultData(""); // reset
    setInput("");

    // Simulate streaming API by progressively appending text
    const simulatedResponse =
      "This is a simulated response for: " + prompt + ".\n\nSuggestions:\n1. Try adding more details.\n2. Replace this function with a real Gemini API call when ready.";

    // simple progressive reveal
    let i = 0;
    const interval = setInterval(() => {
      i += 10;
      setResultData(simulatedResponse.slice(0, i));
      if (i >= simulatedResponse.length) {
        clearInterval(interval);
        setLoading(false);
      }
    }, 40);
  };

  const value = {
    input,
    setInput,
    recentPrompt,
    onSent,
    showResult,
    setShowResult,
    loading,
    resultData,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
