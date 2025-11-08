import React, { useEffect, useRef, useState } from "react";
import { useSocket } from "../../Context/SocketContext/SocketProvider";
import { apiRequest } from "../../Utils/api";

function Message({ messages, currentUserId, selectedUser }) {
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const socket = useSocket();

  // Auto-scroll to bottom when new messages arrive (only if already at bottom)
  useEffect(() => {
    if (isAtBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isAtBottom]);

  // Mark messages as read when viewing
  useEffect(() => {
    if (!selectedUser || !messages.length || !socket) return;

    const unreadMessages = messages.filter(
      (msg) => msg.sender !== currentUserId && !msg.isRead
    );

    if (unreadMessages.length > 0) {
      // Mark as read via API
      apiRequest(`http://localhost:5000/api/messages/read/${selectedUser._id}`, "PUT")
        .catch((err) => console.error("Failed to mark messages as read:", err));

      // Emit socket event for real-time update
      socket.emit("messages_read", {
        senderId: currentUserId,
        receiverId: selectedUser._id,
      });
    }
  }, [messages, selectedUser, currentUserId, socket]);

  // Detect scroll position
  const handleScroll = () => {
    if (!messagesContainerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    const atBottom = scrollHeight - scrollTop - clientHeight < 50;
    setIsAtBottom(atBottom);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    setIsAtBottom(true);
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (date) => {
    const msgDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (msgDate.toDateString() === today.toDateString()) {
      return "TODAY";
    } else if (msgDate.toDateString() === yesterday.toDateString()) {
      return "YESTERDAY";
    } else {
      return msgDate.toLocaleDateString([], {
        month: "numeric",
        day: "numeric",
        year: "numeric",
      }).toUpperCase();
    }
  };

  // Group messages by date
  const groupedMessages = messages.reduce((groups, msg) => {
    const date = formatDate(msg.createdAt);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(msg);
    return groups;
  }, {});

  return (
    <div className="relative flex-1">
      <div 
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="absolute inset-0 px-4 sm:px-16 py-4 overflow-y-auto"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d9dbd5' fill-opacity='0.15' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundColor: '#efeae2'
        }}
      >
      {messages && messages.length > 0 ? (
        <div className="space-y-3">
          {Object.entries(groupedMessages).map(([date, msgs]) => (
            <div key={date}>
              {/* Date Separator - WhatsApp Style */}
              <div className="flex items-center justify-center my-4">
                <div className="bg-[#e9edef] text-[#54656f] text-xs px-3 py-1.5 rounded-md shadow-sm font-normal">
                  {date}
                </div>
              </div>

              {/* Messages for this date */}
              <div className="space-y-1">
                {msgs.map((msg) => {
                  const isCurrentUser = msg.sender === currentUserId;

                  return (
                    <div
                      key={msg._id}
                      className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[65%] px-3 py-2 rounded-lg shadow-sm relative
                          ${
                            isCurrentUser
                              ? "bg-[#d9fdd3] rounded-tr-none"
                              : "bg-white rounded-tl-none"
                          }
                        `}
                        style={{
                          boxShadow: '0 1px 0.5px rgba(0,0,0,0.13)'
                        }}
                      >
                        <p className="text-[14.2px] leading-[19px] text-[#111b21] break-words whitespace-pre-wrap">
                          {msg.content}
                        </p>
                        <div className="flex items-center justify-end gap-1 mt-1">
                          <span className="text-[11px] text-[#667781]">
                            {formatTime(msg.createdAt)}
                          </span>
                          {isCurrentUser && (
                            <span title={msg.isRead ? "Read" : "Delivered"}>
                              {msg.isRead ? (
                                // Blue double check (read)
                                <svg className="w-4 h-4 text-[#53bdeb]" viewBox="0 0 16 15">
                                  <path fill="currentColor" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"/>
                                </svg>
                              ) : (
                                // Gray double check (delivered)
                                <svg className="w-4 h-4 text-[#667781]" viewBox="0 0 16 15">
                                  <path fill="currentColor" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"/>
                                </svg>
                              )}
                            </span>
                          )}
                        </div>
                        {/* Message tail */}
                        <div 
                          className={`absolute bottom-0 ${isCurrentUser ? '-right-2' : '-left-2'}`}
                          style={{
                            width: 0,
                            height: 0,
                            borderStyle: 'solid',
                            ...(isCurrentUser ? {
                              borderWidth: '0 0 13px 10px',
                              borderColor: `transparent transparent #d9fdd3 transparent`
                            } : {
                              borderWidth: '0 10px 13px 0',
                              borderColor: `transparent white transparent transparent`
                            })
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-[#54656f] text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#d9fdd3] flex items-center justify-center">
              <svg className="w-10 h-10 text-[#00a884]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
            </div>
            <p className="text-lg font-light mb-1">No messages here yet...</p>
            <p className="text-sm text-[#667781]">Send a message to start the chat</p>
          </div>
        </div>
      )}
      </div>

      {/* Scroll to bottom button */}
      {!isAtBottom && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-4 right-8 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all"
          title="Scroll to bottom"
        >
          <svg className="w-6 h-6 text-[#54656f]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
          </svg>
        </button>
      )}
    </div>
  );
}

export default Message;
