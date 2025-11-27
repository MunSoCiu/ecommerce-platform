"use client";
import { useState } from "react";
import { apiClient } from "@/lib/api/client";

export default function ChatPage() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const handleSend = async () => {
    if (!prompt) return;
    const userMsg = { sender: "user", text: prompt };
    setMessages([...messages, userMsg]);
    setPrompt("");
    const res = await apiClient.post("/ai/chat", { prompt });
    const botMsg = { sender: "bot", text: res.data.reply };
    setMessages((prev) => [...prev, botMsg]);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-4 rounded-xl shadow-sm">
      <h1 className="text-2xl font-semibold mb-4">Chat OpenAI</h1>
      <div className="h-96 overflow-y-auto border rounded-md p-3 mb-3">
        {messages.map((m, i) => (
          <p
            key={i}
            className={m.sender === "user" ? "text-right" : "text-left"}
          >
            <span
              className={`inline-block px-3 py-2 rounded-lg ${
                m.sender === "user" ? "bg-primary text-white" : "bg-gray-200"
              }`}
            >
              {m.text}
            </span>
          </p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Nhập câu hỏi..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 border rounded-md p-2"
        />
        <button
          onClick={handleSend}
          className="bg-primary text-white px-4 rounded-md"
        >
          Gửi
        </button>
      </div>
    </div>
  );
}
