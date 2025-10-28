import React, { useState, useRef } from "react";
import { useSocket } from "../../Context/SocketContext/SocketProvider";
import { useAuth } from "../../Context/AuthContext/AuthProvider";
import { apiRequest } from "../../Utils/api";

function MessageInput({ selectedUser, onMessageSent }) {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const socket = useSocket();
  const { user } = useAuth();
  const inputRef = useRef(null);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim() || !selectedUser || isSending) return;

    setIsSending(true);
    try {
      // 1. Send to backend for persistence
      await apiRequest("http://localhost:5000/api/messages", "POST", {
        receiverId: selectedUser._id,
        content: message.trim(),
      });

      // 2. Emit via socket for real-time update
      if (socket) {
        socket.emit("send_message", {
          senderId: user._id,
          receiverId: selectedUser._id,
          content: message.trim(),
        });
      }

      setMessage("");
      if (onMessageSent) onMessageSent();
      inputRef.current?.focus();
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <form onSubmit={handleSend} className="flex items-end gap-3">
      <div className="flex-1 relative">
        <textarea
          ref={inputRef}
          rows={1}
          className="w-full px-4 py-3 pr-12 bg-gray-100 border-0 rounded-2xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition max-h-32"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          style={{
            minHeight: "44px",
            maxHeight: "120px",
          }}
          onInput={(e) => {
            e.target.style.height = "44px";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
        />
        <button
          type="button"
          className="absolute right-3 bottom-3 text-gray-400 hover:text-gray-600 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>
      </div>
      <button
        type="submit"
        disabled={!message.trim() || isSending}
        className={`p-3 rounded-2xl font-bold shadow-md transition-all duration-200 flex items-center justify-center
          ${
            message.trim() && !isSending
              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:scale-105"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
      >
        {isSending ? (
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        )}
      </button>
    </form>
  );
}

export default MessageInput;