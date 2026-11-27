import { createContext, useState } from "react";
import PropTypes from "prop-types";
import run, { GeminiApiError } from "../Config/gemini";

export const Context = createContext(null);

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

export const AppProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState("");
  const [loadingChatId, setLoadingChatId] = useState(null);
  const [requestError, setRequestError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const activeChat = chats.find((chat) => chat.id === activeChatId) ?? null;
  const error =
    requestError?.chatId === activeChatId ? requestError : null;
  const loading = loadingChatId !== null;

  const startNewChat = () => {
    setActiveChatId(null);
    setInput("");
    setRequestError(null);
  };

  const selectChat = (chatId) => {
    setActiveChatId(chatId);
    setInput("");
    setRequestError(null);
  };

  const requestResponse = async (prompt, chatId) => {
    setRequestError(null);
    setLoadingChatId(chatId);

    try {
      const response = await run(prompt);
      const assistantMessage = {
        id: createId(),
        role: "assistant",
        content: response,
      };

      setChats((currentChats) =>
        currentChats.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                updatedAt: Date.now(),
                messages: [...chat.messages, assistantMessage],
              }
            : chat
        )
      );
    } catch (requestError) {
      setRequestError({
        chatId,
        prompt,
        message:
          requestError instanceof Error
            ? requestError.message
            : "Gemini couldn't complete the request. Please try again.",
        retryable:
          requestError instanceof GeminiApiError
            ? requestError.retryable
            : true,
      });
    } finally {
      setLoadingChatId(null);
    }
  };

  const onSent = async (prompt = input) => {
    const cleanedPrompt = prompt.trim();
    if (!cleanedPrompt || loading) return;

    const chatId = activeChatId ?? createId();
    const userMessage = {
      id: createId(),
      role: "user",
      content: cleanedPrompt,
    };

    setRequestError(null);
    setInput("");
    setActiveChatId(chatId);
    setChats((currentChats) => {
      const currentChat = currentChats.find((chat) => chat.id === chatId);
      const nextChat = {
        id: chatId,
        title: currentChat?.title ?? cleanedPrompt.slice(0, 48),
        updatedAt: Date.now(),
        messages: [...(currentChat?.messages ?? []), userMessage],
      };

      return [nextChat, ...currentChats.filter((chat) => chat.id !== chatId)];
    });

    await requestResponse(cleanedPrompt, chatId);
  };

  const retryLastRequest = async () => {
    if (!error?.retryable || loading) return;
    await requestResponse(error.prompt, error.chatId);
  };

  const value = {
    activeChat,
    activeChatId,
    chats,
    error,
    input,
    loading,
    loadingChatId,
    onSent,
    retryLastRequest,
    selectChat,
    setInput,
    sidebarOpen,
    startNewChat,
    toggleSidebar: () => setSidebarOpen((isOpen) => !isOpen),
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
