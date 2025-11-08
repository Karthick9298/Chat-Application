import React, { useEffect, useState } from "react";
import { apiRequest } from "../../Utils/api";
import UserProfilePopup from "../User/UserProfilePopup";
import { useOnlineUsers } from "../../Context/SocketContext/SocketProvider";

function Sidebar({ currentUser, onUserSelect, selectedUserId, onLogout }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const onlineUsers = useOnlineUsers();

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await apiRequest("http://localhost:5000/api/users", "GET");
        setUsers(res.data.users || []);
      } catch (err) {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="w-[420px] h-screen bg-[#111b21] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#00a884] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#8696a0] text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-[420px] h-screen bg-[#111b21] flex items-center justify-center">
        <div className="text-center text-[#e9edef]">
          <p className="text-4xl mb-2">⚠️</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <aside className="w-[420px] h-screen bg-[#111b21] flex flex-col border-r border-[#2a3942]">
      {/* Header */}
      <div className="bg-[#202c33] px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowProfile(true)}
            className="flex items-center hover:bg-[#2a3942] rounded-full transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-[#6b7c85] flex items-center justify-center text-[#d1d7db] font-medium">
              {currentUser?.username?.[0]?.toUpperCase() || "U"}
            </div>
          </button>

          <div className="flex items-center gap-6">
            {/* Communities */}
            <button className="text-[#aebac1] hover:text-[#e9edef] transition-colors">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M12.073 2.278c.339-.27.778-.278 1.122-.021l5.772 4.293c.342.255.532.65.532 1.068v8.157c0 .748-.607 1.354-1.354 1.354h-2.813c-.748 0-1.354-.606-1.354-1.354v-4.26c0-.748-.606-1.353-1.354-1.353h-1.248c-.748 0-1.354.605-1.354 1.354v4.259c0 .748-.606 1.354-1.354 1.354H6.855c-.748 0-1.354-.606-1.354-1.354V7.618c0-.418.19-.813.532-1.068l5.772-4.293.268.021z"/>
              </svg>
            </button>

            {/* Status */}
            <button className="text-[#aebac1] hover:text-[#e9edef] transition-colors">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M12 20.664a9.163 9.163 0 0 1-6.521-2.702.977.977 0 0 1 1.381-1.381 7.269 7.269 0 0 0 10.024.244.977.977 0 0 1 1.313 1.445A9.192 9.192 0 0 1 12 20.664zm7.965-6.112a.977.977 0 0 1-.944-1.229 7.26 7.26 0 0 0-4.8-8.804.977.977 0 0 1 .594-1.86 9.212 9.212 0 0 1 6.092 11.169.976.976 0 0 1-.942.724zm-16.025-.39a.977.977 0 0 1-.953-.769 9.21 9.21 0 0 1 6.626-10.86.975.975 0 1 1 .52 1.882l-.015.004a7.259 7.259 0 0 0-5.223 8.558.978.978 0 0 1-.955 1.185z"/>
              </svg>
            </button>

            {/* New Chat */}
            <button className="text-[#aebac1] hover:text-[#e9edef] transition-colors">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M19.005 3.175H4.674C3.642 3.175 3 3.789 3 4.821V21.02l3.544-3.514h12.461c1.033 0 2.064-1.06 2.064-2.093V4.821c-.001-1.032-1.032-1.646-2.064-1.646zm-4.989 9.869H7.041V11.1h6.975v1.944zm3-4H7.041V7.1h9.975v1.944z"/>
              </svg>
            </button>

            {/* Menu */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="text-[#aebac1] hover:text-[#e9edef] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                  <path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"/>
                </svg>
              </button>

              {showMenu && (
                <div className="absolute right-0 top-10 w-52 bg-[#233138] rounded-md shadow-lg py-2 z-50">
                  <button
                    onClick={() => {
                      setShowProfile(true);
                      setShowMenu(false);
                    }}
                    className="w-full px-6 py-2 text-left text-[#e9edef] hover:bg-[#182229] transition-colors text-sm"
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setShowMenu(false);
                    }}
                    className="w-full px-6 py-2 text-left text-[#e9edef] hover:bg-[#182229] transition-colors text-sm"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-[#111b21] px-3 py-2">
        <div className="relative">
          <div className="absolute left-6 top-1/2 -translate-y-1/2">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#8696a0]">
              <path d="M15.009 13.805h-.636l-.22-.219a5.184 5.184 0 0 0 1.256-3.386 5.207 5.207 0 1 0-5.207 5.208 5.183 5.183 0 0 0 3.385-1.255l.221.22v.635l4.004 3.999 1.194-1.195-3.997-4.007zm-4.808 0a3.605 3.605 0 1 1 0-7.21 3.605 3.605 0 0 1 0 7.21z"/>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#202c33] text-[#e9edef] text-sm rounded-lg py-2 pl-14 pr-4 outline-none placeholder-[#8696a0]"
          />
        </div>
      </div>

      {/* Chats List */}
      <div className="flex-1 overflow-y-auto">
        {filteredUsers.length === 0 ? (
          <div className="text-center text-[#8696a0] mt-20">
            <p>No chats found</p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user._id}
              onClick={() => onUserSelect(user)}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                selectedUserId === user._id
                  ? "bg-[#2a3942]"
                  : "hover:bg-[#202c33]"
              }`}
            >
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#6b7c85] flex items-center justify-center text-[#d1d7db] font-medium text-lg">
                  {user.username?.[0]?.toUpperCase() || "U"}
                </div>
                {onlineUsers.has(user._id) && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#25d366] rounded-full border-2 border-[#111b21]"></span>
                )}
              </div>

              <div className="flex-1 min-w-0 border-t border-[#2a3942] py-3">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[#e9edef] font-normal truncate">
                    {user.username || user.email}
                  </h3>
                  <span className="text-[#8696a0] text-xs"></span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[#8696a0] text-sm truncate">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showProfile && (
        <UserProfilePopup
          user={currentUser}
          onClose={() => setShowProfile(false)}
        />
      )}
    </aside>
  );
}

export default Sidebar;
