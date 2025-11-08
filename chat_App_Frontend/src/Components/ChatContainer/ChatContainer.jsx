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
    
    // Handle incoming messages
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
            isRead: false,
          },
        ]);
      }
    };
    
    // Handle read receipts
    const readHandler = ({ senderId, receiverId }) => {
      if (selectedUser && (senderId === selectedUser._id || receiverId === selectedUser._id)) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.sender === user._id && msg.receiver === selectedUser._id
              ? { ...msg, isRead: true, readAt: new Date() }
              : msg
          )
        );
      }
    };
    
    socket.on("receive_message", handler);
    socket.on("messages_read", readHandler);
    
    return () => {
      socket.off("receive_message", handler);
      socket.off("messages_read", readHandler);
    };
  }, [socket, selectedUser, user]);

  const reloadMessages = () => {
    if (!selectedUser) return;
    apiRequest(`http://localhost:5000/api/messages/${selectedUser._id}`, "GET")
      .then((res) => setMessages(res.data.messages || []));
  };

  return (
    <div className="flex h-screen bg-[#111b21] overflow-hidden">
      {/* Sidebar - 30% width */}
      <div className="w-full md:w-[30%] lg:w-[35%] xl:w-[30%] min-w-[300px] max-w-[500px]">
        <Sidebar
          currentUser={user}
          onUserSelect={setSelectedUser}
          selectedUserId={selectedUser?._id}
          onLogout={handleLogout}
        />
      </div>

      {/* Chat Area - 70% width */}
      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            <Header selectedUser={selectedUser} onLogout={handleLogout} />
            
            {loadingMessages ? (
              <div className="flex-1 flex items-center justify-center bg-[#efeae2]">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 border-4 border-[#00a884] border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-[#54656f] text-sm">Loading messages...</p>
                </div>
              </div>
            ) : (
              <>
                <Message messages={messages} currentUserId={user._id} selectedUser={selectedUser} />
                <MessageInput
                  selectedUser={selectedUser}
                  onMessageSent={reloadMessages}
                />
              </>
            )}
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#f8f9fa] border-l border-[#d1d7db]">
            <div className="max-w-md text-center px-8">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-80 h-80 mb-6">
                  <img 
                    src="data:image/svg+xml,%3Csvg viewBox='0 0 303 172' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient x1='50%25' y1='0%25' x2='50%25' y2='100%25' id='a'%3E%3Cstop stop-color='%23F9F9F9' offset='0%25'/%3E%3Cstop stop-color='%23E6E6E6' offset='100%25'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M272.5 17h-30a5.5 5.5 0 0 1-5.5-5.5v-6a5.5 5.5 0 0 1 5.5-5.5h30a5.5 5.5 0 0 1 5.5 5.5v6a5.5 5.5 0 0 1-5.5 5.5z' fill='url(%23a)'/%3E%3Cpath d='M279 159a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V39a6 6 0 0 1 6-6h243a6 6 0 0 1 6 6v120z' fill='%2300BFA5'/%3E%3Cpath d='M273 153a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V45a6 6 0 0 1 6-6h237a6 6 0 0 1 6 6v108z' fill='%23FFF'/%3E%3C/g%3E%3C/svg%3E"
                    alt="WhatsApp Web"
                    className="w-full h-full opacity-60"
                  />
                </div>
              </div>
              <h2 className="text-[#41525d] text-3xl font-light mb-5">
                ChatApp Web
              </h2>
              <p className="text-[#667781] text-sm leading-6 mb-6">
                Send and receive messages without keeping your phone online.<br />
                Use ChatApp on up to 4 linked devices and 1 phone at the same time.
              </p>
              <div className="flex items-center justify-center gap-2 text-[#667781] text-xs border-t border-[#e9edef] pt-6 mt-6">
                <svg viewBox="0 0 10 12" className="w-3 h-3 fill-current">
                  <path d="M5 0C3.13 0 1.6 1.53 1.6 3.4c0 1.87 1.53 3.4 3.4 3.4 1.87 0 3.4-1.53 3.4-3.4C8.4 1.53 6.87 0 5 0zm0 6.2C3.46 6.2 2.2 4.94 2.2 3.4 2.2 1.86 3.46.6 5 .6c1.54 0 2.8 1.26 2.8 2.8 0 1.54-1.26 2.8-2.8 2.8z"/>
                  <path d="M5 2.5c-.17 0-.3.13-.3.3v1.5h.6V2.8c0-.17-.13-.3-.3-.3z"/>
                </svg>
                <span>Your personal messages are end-to-end encrypted</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatContainer;
