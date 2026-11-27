import { useContext } from "react";
import { Context } from "../../context/Context";
import Icon from "../Icon";
import "./Sidebar.css";

const Sidebar = () => {
  const {
    activeChatId,
    chats,
    selectChat,
    sidebarOpen,
    startNewChat,
    toggleSidebar,
  } = useContext(Context);

  return (
    <aside className={`sidebar${sidebarOpen ? "" : " sidebar--collapsed"}`}>
      <div className="sidebar__top">
        <div className="sidebar__brand-row">
          <button
            className="sidebar__icon-button"
            type="button"
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <Icon name="menu" />
          </button>
          {sidebarOpen && <span className="sidebar__brand">Gemini</span>}
        </div>

        <button
          className="new-chat-button"
          type="button"
          onClick={startNewChat}
          aria-label="New chat"
          title="New chat"
        >
          <Icon name="plus" />
          {sidebarOpen && <span>New chat</span>}
        </button>

        {sidebarOpen && (
          <section className="chat-history" aria-label="Recent chats">
            <h2 className="chat-history__heading">Recent</h2>
            {chats.length === 0 ? (
              <p className="chat-history__empty">Your conversations will appear here</p>
            ) : (
              <ul className="chat-history__list">
                {chats.map((chat) => (
                  <li key={chat.id}>
                    <button
                      className={`chat-history__item${chat.id === activeChatId ? " is-active" : ""}`}
                      type="button"
                      onClick={() => selectChat(chat.id)}
                      title={chat.title}
                    >
                      <Icon name="message" size={17} />
                      <span>{chat.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>

      <div className="sidebar__profile">
        <div className="profile-avatar" aria-hidden="true">N</div>
        {sidebarOpen && (
          <div className="profile-copy">
            <span className="profile-copy__name">Your workspace</span>
            <span className="profile-copy__plan">Gemini 3.8 Flash</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
