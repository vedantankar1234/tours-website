import { useEffect, useState } from "react";
import "./ChatBot.css";

function AlienChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (open) {
      setMessages([
        { from: "bot", text: "👽 Greetings, human! I am ZORBO." }
      ]);

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: "How can I assist your travel today?" }
        ]);
      }, 2500);
    }
  }, [open]);

  const reply = (msg) => {
    msg = msg.toLowerCase();
    if (msg.includes("goa")) return "🏖️ Goa is warm and pleasant. Packages start at ₹15,000.";
    if (msg.includes("manali")) return "🏔️ Manali detected. Cold but beautiful!. Packages start at ₹18,000";
    if (msg.includes("kerala")) return "🏔️ Discover the magic of Kerala, Packages start at ₹20,000";
    if (msg.includes("booking")) return "🛸 Use the Book Tour page to reserve your journey.";
    if (msg.includes("price")) return "💰 Prices depend on planet… I mean destination.";
    if (msg.includes("destination")) return "Yes Sure, We have 3 planets...i mean destinations, Goa , Kerala, & Manali.";
    if (msg.includes("register")) return "New Users need to Signup first. Login is for the admin";
    if (msg.includes("query")) return "you can send your queries in Enquiry bar..and check status from My Enquiry tab";
    if (msg.includes("ticket")) return "Once you have paid and the status is confirmed by the admin tickets will be available in My Booking tab.";
    return "👽 I am still learning Earth language.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: reply(input) }]);
    }, 1200);

    setInput("");
  };

  return (
    <>
      {/* ALIEN FLOATING ICON */}
      <div className="alien-container" onClick={() => setOpen(!open)}>
        <div className="alien-head">
          <div className="eye left"></div>
          <div className="eye right"></div>
        </div>
      </div>

      {/* CHAT WINDOW */}
      {open && (
        <div className="alien-chat-window">
          <div className="chat-header">
            👽 ZORBO AI
            <span onClick={() => setOpen(false)}>✖</span>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chat-footer">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Speak, human..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default AlienChatBot;
