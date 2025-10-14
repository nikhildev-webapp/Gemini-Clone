import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../assets/assets";
import {context} from '../../../context/Context'

const Main = () => {
  const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } =
    useContext(context);

  return (
    <div className="main">
      <div className="nav">
        <p className="brand">Gemini</p>
        <img className="user" src={assets.user_icon} alt="User" />
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>How can I help you?</p>
            </div>

            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="Compass" />
              </div>

              <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="Bulb" />
              </div>

              <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="Message" />
              </div>

              <div className="card">
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="Code" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            {loading ? <p>Loading...</p> : <pre>{resultData}</pre>}
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Enter your prompt here..."
              onKeyDown={(e) => {
                if (e.key === "Enter") onSent();
              }}
            />
            <div className="icons">
              <img src={assets.gallery_icon} alt="Gallery" />
              <img src={assets.mic_icon} alt="Mic" />
              <img className="send" onClick={() => onSent()} src={assets.send_icon} alt="Send" />
            </div>
          </div>

          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double check its response.
          </p>

          {recentPrompt && recentPrompt.length > 0 && (
            <div className="recent">
              <h4>Recent:</h4>
              <ul>
                {recentPrompt.map((r, idx) => (
                  <li key={idx}>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Main;
