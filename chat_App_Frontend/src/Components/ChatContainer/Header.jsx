import React, { useState, useEffect } from "react";
import { useOnlineUsers, useSocket } from "../../Context/SocketContext/SocketProvider";

function Header({ selectedUser, onLogout }) {
  const [showMenu, setShowMenu] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const onlineUsers = useOnlineUsers();
  const socket = useSocket();

  const isUserOnline = selectedUser ? onlineUsers.has(selectedUser._id) : false;

  useEffect(() => {
    if (!socket || !selectedUser) return;

    const handleTyping = ({ userId, isTyping: typing }) => {
      if (userId === selectedUser._id) {
        setIsTyping(typing);
        if (typing) {
          setTimeout(() => setIsTyping(false), 3000);
        }
      }
    };

    socket.on("user_typing", handleTyping);
    return () => socket.off("user_typing", handleTyping);
  }, [socket, selectedUser]);

  return (
    <header className="bg-[#f0f2f5] border-b border-[#d1d7db] px-4 py-2.5">
      <div className="flex items-center justify-between">
        {selectedUser ? (
          <>
            {/* Selected User Info */}
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full bg-[#dfe5e7] flex items-center justify-center text-[#54656f] font-semibold text-lg relative">
                {selectedUser?.username?.[0]?.toUpperCase() || "👤"}
                {isUserOnline && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] rounded-full border-2 border-[#f0f2f5]"></span>
                )}
              </div>
              <div className="flex flex-col">
                <h2 className="font-medium text-[#111b21] text-base">
                  {selectedUser.username || selectedUser.email}
                </h2>
                <p className="text-xs text-[#667781]">
                  {isTyping ? (
                    <span className="text-[#00a884] animate-pulse">typing...</span>
                  ) : isUserOnline ? (
                    "online"
                  ) : (
                    "offline"
                  )}
                </p>
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-5">
              {/* Search */}
              <button className="text-[#54656f] hover:text-[#111b21] transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.009 13.805h-.636l-.22-.219a5.184 5.184 0 001.256-3.386 5.207 5.207 0 10-5.207 5.208 5.183 5.183 0 003.385-1.255l.221.22v.635l4.004 3.999 1.194-1.195-3.997-4.007zm-4.808 0a3.605 3.605 0 11-.001-7.209 3.605 3.605 0 01.001 7.209z"/>
                </svg>
              </button>

              {/* More Options */}
              <div className="relative">
                <button 
                  onClick={() => setShowMenu(!showMenu)}
                  className="text-[#54656f] hover:text-[#111b21] transition"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 7a2 2 0 100-4 2 2 0 000 4zm0 2a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4z"/>
                  </svg>
                </button>

                {showMenu && (
                  <div className="absolute right-0 top-10 w-52 bg-white rounded shadow-lg py-2 z-50">
                    <button className="w-full px-6 py-3 text-left text-[#3b4a54] hover:bg-[#f5f6f6] transition text-sm">
                      Contact info
                    </button>
                    <button className="w-full px-6 py-3 text-left text-[#3b4a54] hover:bg-[#f5f6f6] transition text-sm">
                      Select messages
                    </button>
                    <button className="w-full px-6 py-3 text-left text-[#3b4a54] hover:bg-[#f5f6f6] transition text-sm">
                      Mute notifications
                    </button>
                    <button className="w-full px-6 py-3 text-left text-[#3b4a54] hover:bg-[#f5f6f6] transition text-sm">
                      Clear messages
                    </button>
                    <div className="border-t border-[#e9edef] my-1"></div>
                    <button 
                      onClick={onLogout}
                      className="w-full px-6 py-3 text-left text-[#d9534f] hover:bg-[#f5f6f6] transition text-sm"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 rounded-full bg-[#00a884] flex items-center justify-center text-white text-xl">
              💬
            </div>
            <h1 className="text-lg font-medium text-[#111b21]">
              ChatApp
            </h1>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
