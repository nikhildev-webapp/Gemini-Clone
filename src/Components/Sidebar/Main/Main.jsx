import { useContext, useEffect, useRef } from "react";
import { Context } from "../../../context/Context";
import Icon from "../../Icon";
import "./Main.css";

const suggestions = [
  {
    icon: "compass",
    title: "Plan a weekend escape",
    prompt: "Plan a relaxing weekend trip for me with a thoughtful itinerary.",
  },
  {
    icon: "bulb",
    title: "Understand something new",
    prompt: "Explain a complex idea in a clear, memorable way.",
  },
  {
    icon: "code",
    title: "Build or debug code",
    prompt: "Help me write and debug a small JavaScript function.",
  },
  {
    icon: "sparkles",
    title: "Get creative",
    prompt: "Give me five fresh creative ideas for a personal project.",
  },
];

const Main = () => {
  const {
    activeChat,
    error,
    input,
    loading,
    loadingChatId,
    onSent,
    retryLastRequest,
    setInput,
    toggleSidebar,
  } = useContext(Context);
  const textareaRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messages = activeChat?.messages ?? [];
  const isActiveLoading = Boolean(activeChat && loadingChatId === activeChat.id);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [input]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isActiveLoading, error]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSent();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSent();
    }
  };

  return (
    <main className="main">
      <header className="topbar">
        <div className="topbar__left">
          <button
            className="icon-button topbar__menu"
            type="button"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            <Icon name="menu" />
          </button>
          <div className="topbar__title">Gemini</div>
          <div className="model-badge">
            <span className="model-badge__dot" />
            Gemini 3.8 Flash
            <Icon name="chevron" size={16} />
          </div>
        </div>
        <div className="profile-avatar topbar__avatar" aria-label="Your profile">
          N
        </div>
      </header>

      <section className={`conversation${activeChat ? " conversation--active" : ""}`}>
        <div className="conversation__inner">
          {!activeChat ? (
            <div className="welcome">
              <div className="welcome__mark">
                <Icon name="sparkles" size={25} />
              </div>
              <p className="welcome__eyebrow">YOUR AI ASSISTANT</p>
              <h1>
                Hello there<span>.</span>
                <br />
                <span className="welcome__gradient">How can I help?</span>
              </h1>
              <p className="welcome__description">
                Explore an idea, solve a problem, or make something wonderful.
              </p>

              <div className="suggestions" aria-label="Suggested prompts">
                {suggestions.map((suggestion) => (
                  <button
                    className="suggestion-card"
                    key={suggestion.title}
                    type="button"
                    onClick={() => onSent(suggestion.prompt)}
                    disabled={loading}
                  >
                    <span className={`suggestion-card__icon suggestion-card__icon--${suggestion.icon}`}>
                      <Icon name={suggestion.icon} size={19} />
                    </span>
                    <span className="suggestion-card__title">{suggestion.title}</span>
                    <span className="suggestion-card__prompt">{suggestion.prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list" aria-live="polite">
              {messages.map((message) => (
                <article className={`message message--${message.role}`} key={message.id}>
                  {message.role === "assistant" && (
                    <div className="message__avatar">
                      <Icon name="sparkles" size={17} />
                    </div>
                  )}
                  <div className="message__content">{message.content}</div>
                </article>
              ))}

              {isActiveLoading && (
                <div className="message message--assistant" role="status" aria-label="Gemini is thinking">
                  <div className="message__avatar">
                    <Icon name="sparkles" size={17} />
                  </div>
                  <div className="typing-indicator"><span /><span /><span /></div>
                </div>
              )}

              {error && (
                <div className="error-banner" role="alert">
                  <p>{error.message}</p>
                  {error.retryable && (
                    <button
                      className="error-banner__retry"
                      type="button"
                      onClick={retryLastRequest}
                      disabled={loading}
                    >
                      Try again
                    </button>
                  )}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </section>

      <footer className="composer-area">
        <form className="composer" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="prompt-input">Message Gemini</label>
          <textarea
            id="prompt-input"
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Gemini anything"
            disabled={loading}
          />
          <div className="composer__bottom">
            <span className="composer__hint">Shift + Enter for a new line</span>
            <button
              className="send-button"
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              title="Send message"
            >
              <Icon name="arrowUp" size={19} />
            </button>
          </div>
        </form>
        <p className="disclaimer">
          Gemini can make mistakes, so double-check its responses.
        </p>
      </footer>
    </main>
  );
};

export default Main;
