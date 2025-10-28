import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Message from "./Message";
import { useAuth } from "../../Context/AuthContext/AuthProvider";
import { apiRequest } from "../../Utils/api";
import { useNavigate } from "react-router-dom";
import MessageInput from "../MessagingComponent/MessageInput";
import { useSocket } from "../../Context/SocketContext/SocketProvider";

function ChatContainer() {
  const { user, setUser } = useAuth();
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const navigate = useNavigate();
  const socket = useSocket();

  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    navigate("/");
  };

  useEffect(() => {
    if (!selectedUser) {
      setMessages([]);
      return;
    }
    setLoadingMessages(true);
    apiRequest(`http://localhost:5000/api/messages/${selectedUser._id}`, "GET")
      .then((res) => setMessages(res.data.messages || []))
      .catch(() => setMessages([]))
      .finally(() => setLoadingMessages(false));
  }, [selectedUser]);

  useEffect(() => {
    if (!socket) return;
    const handler = (msg) => {
      if (
        selectedUser &&
        ((msg.senderId === selectedUser._id && msg.receiverId === user._id) ||
          (msg.senderId === user._id && msg.receiverId === selectedUser._id))
      ) {
        setMessages((prev) => [
          ...prev,
          {
            _id: Math.random().toString(36),
            sender: msg.senderId,
            receiver: msg.receiverId,
            content: msg.content,
            createdAt: msg.timestamp || new Date(),
          },
        ]);
      }
    };
    socket.on("receive_message", handler);
    return () => socket.off("receive_message", handler);
  }, [socket, selectedUser, user]);

  const reloadMessages = () => {
    if (!selectedUser) return;
    apiRequest(`http://localhost:5000/api/messages/${selectedUser._id}`, "GET")
      .then((res) => setMessages(res.data.messages || []));
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        onUserSelect={setSelectedUser}
        selectedUserId={selectedUser?._id}
      />

      <div className="flex-1 flex flex-col">
        <Header user={user} onLogout={handleLogout} selectedUser={selectedUser} />

        <div className="flex-1 flex flex-col overflow-hidden">
          {selectedUser ? (
            loadingMessages ? (
              <div className="flex-1 flex flex-col items-center justify-center text-blue-500 bg-white">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="font-semibold text-lg">Loading messages...</p>
              </div>
            ) : (
              <div className="flex flex-col h-full bg-white">
                <div className="flex-1 overflow-hidden">
                  <Message messages={messages} currentUserId={user._id} />
                </div>
                <div className="border-t border-gray-200 px-4 py-4 bg-white">
                  <MessageInput
                    selectedUser={selectedUser}
                    onMessageSent={reloadMessages}
                  />
                </div>
              </div>
            )
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-white">
              <div className="max-w-md text-center px-4">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-700 mb-2">
                  Welcome to ChatApp!
                </h2>
                <p className="text-gray-500 mb-1">
                  Select a conversation from the sidebar to start chatting
                </p>
                <p className="text-sm text-gray-400">
                  Send and receive messages in real-time 💬
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatContainer;
