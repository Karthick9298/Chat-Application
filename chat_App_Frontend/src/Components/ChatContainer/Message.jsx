import React, { useEffect, useRef } from "react";

function Message({ messages, currentUserId }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
      return "Today";
    } else if (msgDate.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return msgDate.toLocaleDateString([], {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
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
    <div className="flex-1 px-4 sm:px-6 py-4 overflow-y-auto">
      {messages && messages.length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedMessages).map(([date, msgs]) => (
            <div key={date}>
              {/* Date Separator */}
              <div className="flex items-center justify-center my-4">
                <div className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full font-medium">
                  {date}
                </div>
              </div>

              {/* Messages for this date */}
              <ul className="space-y-3">
                {msgs.map((msg, index) => {
                  const isCurrentUser = msg.sender === currentUserId;
                  const showAvatar = index === 0 || msgs[index - 1].sender !== msg.sender;

                  return (
                    <li
                      key={msg._id}
                      className={`flex items-end gap-2 ${isCurrentUser ? "justify-end" : "justify-start"}`}
                    >
                      {!isCurrentUser && (
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-xs font-bold shadow-sm ${showAvatar ? "" : "invisible"}`}>
                          {msg.senderName?.[0]?.toUpperCase() || "U"}
                        </div>
                      )}

                      <div
                        className={`group relative max-w-[70%] ${isCurrentUser ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`px-4 py-2.5 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md
                            ${
                              isCurrentUser
                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-none"
                                : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                            }
                          `}
                        >
                          <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">
                            {msg.content}
                          </p>
                        </div>
                        <div
                          className={`flex items-center gap-1 mt-1 px-2 ${
                            isCurrentUser ? "justify-end" : "justify-start"
                          }`}
                        >
                          <span className="text-[0.65rem] text-gray-500">
                            {formatTime(msg.createdAt)}
                          </span>
                          {isCurrentUser && (
                            <svg
                              className="w-3.5 h-3.5 text-blue-500"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                      </div>

                      {isCurrentUser && <div className="w-8"></div>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
          <div className="text-6xl mb-4">💬</div>
          <p className="text-lg font-medium mb-2">No messages yet</p>
          <p className="text-sm">Send a message to start the conversation!</p>
        </div>
      )}
    </div>
  );
}

export default Message;
