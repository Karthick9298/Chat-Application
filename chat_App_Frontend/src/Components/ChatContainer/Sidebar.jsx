import React, { useEffect, useState } from "react";
import { apiRequest } from "../../Utils/api";

function Sidebar({ onUserSelect, selectedUserId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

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

  const filteredUsers = users.filter(user =>
    user.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading)
    return (
      <div className="flex items-center justify-center h-full text-blue-500 font-semibold text-lg animate-pulse bg-white">
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center h-full text-red-500 font-semibold bg-white p-4">
        <div className="text-center">
          <p className="text-4xl mb-2">⚠️</p>
          <p>{error}</p>
        </div>
      </div>
    );

  return (
    <aside className="h-screen w-80 bg-white border-r border-gray-200 flex flex-col shadow-sm">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Messages</h2>
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <svg
            className="absolute left-3 top-3 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* User List */}
      <ul className="flex-1 overflow-y-auto px-2 py-2">
        {filteredUsers.length === 0 ? (
          <div className="text-center text-gray-400 mt-10">
            <p className="text-3xl mb-2">🔍</p>
            <p>No users found</p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <li
              key={user._id}
              className={`flex items-center gap-3 px-3 py-3 mb-1 rounded-xl cursor-pointer transition-all duration-200
              ${
                selectedUserId === user._id
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 shadow-sm"
                  : "hover:bg-gray-50"
              }`}
              onClick={() => onUserSelect(user)}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
                  {user?.username?.[0]?.toUpperCase() || "👤"}
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-semibold truncate ${selectedUserId === user._id ? "text-blue-700" : "text-gray-900"}`}>
                  {user.username || user.email}
                </p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
              {selectedUserId === user._id && (
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </li>
          ))
        )}
      </ul>

      {/* Footer - Stats */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            {filteredUsers.length} {filteredUsers.length === 1 ? "Contact" : "Contacts"}
          </span>
          <span>Online</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
