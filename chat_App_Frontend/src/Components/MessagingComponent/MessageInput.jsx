import React, { useState, useRef, useCallback } from "react";
import { useSocket } from "../../Context/SocketContext/SocketProvider";
import { useAuth } from "../../Context/AuthContext/AuthProvider";
import { apiRequest } from "../../Utils/api";

function MessageInput({ selectedUser, onMessageSent }) {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const socket = useSocket();
  const { user } = useAuth();
  const inputRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const emitTyping = useCallback((typing) => {
    if (socket && selectedUser) {
      socket.emit("typing", {
        receiverId: selectedUser._id,
        isTyping: typing,
      });
    }
  }, [socket, selectedUser]);

  const handleMessageChange = (e) => {
    const newMessage = e.target.value;
    
    // Input validation
    if (newMessage.length > 5000) {
      setError("Message too long (max 5000 characters)");
      return;
    }
    
    setError("");
    setMessage(newMessage);

    // Emit typing event
    if (newMessage.trim() && !typingTimeoutRef.current) {
      emitTyping(true);
    }

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Stop typing after 2 seconds of inactivity
    typingTimeoutRef.current = setTimeout(() => {
      emitTyping(false);
      typingTimeoutRef.current = null;
    }, 2000);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!message.trim()) {
      setError("Message cannot be empty");
      return;
    }
    
    if (!selectedUser) {
      setError("No user selected");
      return;
    }
    
    if (isSending) return;

    // Stop typing indicator
    emitTyping(false);
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }

    setIsSending(true);
    setError("");
    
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
      setError("Failed to send message. Please try again.");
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
    <div className="bg-[#f0f2f5] px-4 py-3 border-t border-[#d1d7db]">
      {error && (
        <div className="mb-2 px-3 py-2 bg-[#fff4e6] border border-[#ffa500] text-[#d9534f] text-sm rounded">
          {error}
        </div>
      )}
      <form onSubmit={handleSend} className="flex items-end gap-2">
        {/* Emoji Button */}
        <button
          type="button"
          className="text-[#54656f] hover:text-[#111b21] transition p-2"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9.153 11.603c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962.644 1.962 1.439 1.962zm-3.204 1.362c-.026-.307-.131 5.218 6.063 5.551 6.066-.25 6.066-5.551 6.066-5.551-6.078 1.416-12.129 0-12.129 0zm11.363 1.108s-.669 1.959-5.051 1.959c-4.27 0-5.064-1.959-5.064-1.959s.283.005.762.037c.643.045 1.329.063 2.016.063l.176-.002c.623-.002 1.242-.022 1.843-.063.479-.032.761-.037.761-.037s-.794 1.959-5.064 1.959c-4.382 0-5.051-1.959-5.051-1.959l.05.008c.062.01.125.019.188.027.375.049.787.087 1.206.114.42.027.842.041 1.247.041.811 0 1.576-.073 2.124-.206l.169-.041c.548.133 1.313.206 2.124.206.405 0 .827-.014 1.247-.041.419-.027.831-.065 1.206-.114.063-.008.126-.017.188-.027l.05-.008zm-11.51-4.32c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962.644 1.962 1.439 1.962zm10.289 3.55c.078-.07.155-.148.229-.231l.02-.022c.246-.282.472-.602.667-.949l.012-.021c.179-.316.33-.658.448-1.013l.007-.021c.11-.327.192-.668.245-1.013l.003-.021c.051-.339.078-.685.078-1.034 0-.349-.027-.695-.078-1.034l-.003-.021c-.053-.345-.135-.686-.245-1.013l-.007-.021c-.118-.355-.269-.697-.448-1.013l-.012-.021c-.195-.347-.421-.667-.667-.949l-.02-.022c-.074-.083-.151-.161-.229-.231l-.022-.019c-.27-.248-.569-.465-.887-.643l-.02-.011c-.296-.166-.611-.302-.936-.408l-.021-.007c-.316-.102-.646-.174-.982-.215l-.021-.003c-.335-.041-.676-.062-1.02-.062s-.685.021-1.02.062l-.021.003c-.336.041-.666.113-.982.215l-.021.007c-.325.106-.64.242-.936.408l-.02.011c-.318.178-.617.395-.887.643l-.022.019c-.078.07-.155.148-.229.231l-.02.022c-.246.282-.472.602-.667.949l-.012.021c-.179.316-.33.658-.448 1.013l-.007.021c-.11.327-.192.668-.245 1.013l-.003.021c-.051.339-.078.685-.078 1.034 0 .349.027.695.078 1.034l.003.021c.053.345.135.686.245 1.013l.007.021c.118.355.269.697.448 1.013l.012.021c.195.347.421.667.667.949l.02.022c.074.083.151.161.229.231l.022.019c.27.248.569.465.887.643l.02.011c.296.166.611.302.936.408l.021.007c.316.102.646.174.982.215l.021.003c.335.041.676.062 1.02.062s.685-.021 1.02-.062l.021-.003c.336-.041.666-.113.982-.215l.021-.007c.325-.106.64-.242.936-.408l.02-.011c.318-.178.617-.395.887-.643l.022-.019z"/>
          </svg>
        </button>

        {/* Attach Button */}
        <button
          type="button"
          className="text-[#54656f] hover:text-[#111b21] transition p-2"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1.816 15.556v.002c0 1.502.584 2.912 1.646 3.972s2.472 1.647 3.974 1.647a5.58 5.58 0 003.972-1.645l9.547-9.548c.769-.768 1.147-1.767 1.058-2.817-.079-.968-.548-1.927-1.319-2.698-1.594-1.592-4.068-1.711-5.517-.262l-7.916 7.915c-.881.881-.792 2.25.214 3.261.959.958 2.423 1.053 3.263.215l5.511-5.512c.28-.28.267-.722.053-.936l-.244-.244c-.191-.191-.567-.349-.957.04l-5.506 5.506c-.18.18-.635.127-.976-.214-.098-.097-.576-.613-.213-.973l7.915-7.917c.818-.817 2.267-.699 3.23.262.5.501.802 1.1.849 1.685.051.573-.156 1.111-.589 1.543l-9.547 9.549a3.97 3.97 0 01-2.829 1.171 3.975 3.975 0 01-2.83-1.173 3.973 3.973 0 01-1.172-2.828c0-1.071.415-2.076 1.172-2.83l7.209-7.211c.157-.157.264-.579.028-.814L11.5 4.36a.572.572 0 00-.834.018l-7.205 7.207a5.577 5.577 0 00-1.645 3.971z"/>
          </svg>
        </button>

        {/* Input Field */}
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            rows={1}
            className="w-full px-4 py-2.5 bg-white border-0 rounded-lg text-[15px] resize-none focus:outline-none focus:ring-0 transition"
            value={message}
            onChange={handleMessageChange}
            onKeyPress={handleKeyPress}
            placeholder="Type a message"
            maxLength={5000}
            style={{
              minHeight: "42px",
              maxHeight: "120px",
            }}
            onInput={(e) => {
              e.target.style.height = "42px";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
          />
          {message.length > 4500 && (
            <span className="absolute bottom-1 right-2 text-xs text-[#667781]">
              {message.length}/5000
            </span>
          )}
        </div>

        {/* Send/Mic Button */}
        <button
          type={message.trim() ? "submit" : "button"}
          disabled={isSending}
          className="text-[#54656f] hover:text-[#111b21] transition p-2"
        >
          {isSending ? (
            <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : message.trim() ? (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z"/>
            </svg>
          ) : (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.999 14.942c2.001 0 3.531-1.53 3.531-3.531V4.35c0-2.001-1.53-3.531-3.531-3.531S8.469 2.35 8.469 4.35v7.061c0 2.001 1.53 3.531 3.53 3.531zm6.238-3.53c0 3.531-2.942 6.002-6.237 6.002s-6.237-2.471-6.237-6.002H3.761c0 4.001 3.178 7.297 7.061 7.885v3.884h2.354v-3.884c3.884-.588 7.061-3.884 7.061-7.885h-2z"/>
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}

export default MessageInput;