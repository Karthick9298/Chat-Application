import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "../AuthContext/AuthProvider";

const SocketContext = createContext();

export function SocketProvider({ children }) {
  const { user } = useAuth();
  const socketRef = useRef(null);
  const [onlineUsers, setOnlineUsers] = useState(new Set());

  useEffect(() => {
    if (user && !socketRef.current) {
      socketRef.current = io("http://localhost:5000", {
        withCredentials: true,
        transports: ["websocket"],
      });

      socketRef.current.emit("setup", user._id);

      socketRef.current.on("online_users", (users) => {
        setOnlineUsers(new Set(users));
      });

      socketRef.current.on("user_online", ({ userId, isOnline }) => {
        setOnlineUsers((prev) => {
          const newSet = new Set(prev);
          if (isOnline) {
            newSet.add(userId);
          } else {
            newSet.delete(userId);
          }
          return newSet;
        });
      });
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  return context?.socket || null;
}

export function useOnlineUsers() {
  const context = useContext(SocketContext);
  return context?.onlineUsers || new Set();
}
