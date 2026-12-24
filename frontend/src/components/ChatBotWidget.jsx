import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircleQuestion, X, Send, Sparkles } from "lucide-react";
import { GREETING, getReply } from "../utils/chatReplies";
import "../styles/home/chatbot.css";

export default function ChatBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", ...GREETING },
  ]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef(null);

  // Allow other components (e.g. the floating dock) to open the bot globally.
  useEffect(() => {
    const openHandler = () => setIsOpen(true);
    window.addEventListener("phronix:open-chatbot", openHandler);
    return () => window.removeEventListener("phronix:open-chatbot", openHandler);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const userMsg = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setDraft("");
    setIsTyping(true);

    const { text, links } = getReply(trimmed);

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text, links }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      <button
        type="button"
        className="chatbot-fab"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close chat" : "Ask a question"}
        data-cursor-label="Ask"
      >
        {isOpen ? <X size={22} /> : <MessageCircleQuestion size={24} />}
      </button>

      {isOpen && (
        <div className="chatbot-panel" role="dialog" aria-label="Phronix assistant" data-lenis-prevent>
          <div className="chatbot-panel__header">
            <div className="chatbot-panel__title">
              <Sparkles size={15} />
              <span>Phronix Assistant</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="chatbot-panel__badge">Quick answers</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "rgba(255,255,255,0.6)",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                  padding: "2px",
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="chatbot-panel__messages" ref={listRef}>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`chatbot-msg chatbot-msg--${m.role}`}
              >
                {m.text}
                {m.links && (
                  <div className="chatbot-msg__links">
                    {m.links.map((l) =>
                      l.to ? (
                        <Link key={l.label} to={l.to} onClick={() => setIsOpen(false)}>
                          {l.label}
                        </Link>
                      ) : (
                        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label}
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="chatbot-msg chatbot-msg--bot chatbot-msg--typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <form className="chatbot-panel__input" onSubmit={handleSend}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about services, prices, our work…"
              aria-label="Message"
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
