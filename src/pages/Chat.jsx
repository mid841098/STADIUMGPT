import { useState } from "react";
import { sendMessage } from "../services/api";

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const data = await sendMessage(updatedMessages);

      setMessages([
        ...updatedMessages,
        {
          sender: "ai",
          text: data.reply,
        },
      ]);
    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          sender: "ai",
          text: "⚠️ Unable to connect to StadiumGPT.",
        },
      ]);
    }

    setMessage("");
    setLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-4xl font-bold text-center mb-6">
        🏟 StadiumGPT
      </h1>

      <div className="border rounded-lg h-125 overflow-y-auto p-4 bg-gray-100">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-4 flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`p-3 rounded-lg max-w-[70%] ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              <strong>
                {msg.sender === "user"
                  ? "👤 You"
                  : "🤖 StadiumGPT"}
              </strong>

              <p className="mt-2 whitespace-pre-wrap">
                {msg.text}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-gray-500">
            🤖 StadiumGPT is thinking...
          </p>
        )}

      </div>

      <div className="flex gap-3 mt-5">

        <input
          type="text"
          className="flex-1 border rounded-lg p-3"
          placeholder="Ask anything about the stadium..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default Chat;