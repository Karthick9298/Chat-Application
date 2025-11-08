import { Server, Socket } from "socket.io";

const users = new Map<string, string>(); // userId -> socketId
const onlineUsers = new Set<string>(); // Set of online user IDs

export const socketHandler = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    console.log("⚡ New client connected", socket.id);

    // Listen for user to send their userId (to identify them)
    socket.on("setup", (userId: string) => {
      users.set(userId, socket.id);
      onlineUsers.add(userId);
      
      // Broadcast to all users that this user is online
      io.emit("user_online", { userId, isOnline: true });
      
      // Send current online users to the newly connected user
      socket.emit("online_users", Array.from(onlineUsers));
      
      console.log(`User ${userId} connected with socket ${socket.id}`);
    });

    // Handle sending a message
    socket.on("send_message", ({ senderId, receiverId, content }) => {
      const receiverSocketId = users.get(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive_message", {
          senderId,
          receiverId,
          content,
          timestamp: new Date(),
        });
        console.log(`Message sent from ${senderId} to ${receiverId}`);
      }
    });

    // Handle typing indicator
    socket.on("typing", ({ senderId, receiverId }) => {
      const receiverSocketId = users.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("user_typing", { userId: senderId });
      }
    });

    socket.on("stop_typing", ({ senderId, receiverId }) => {
      const receiverSocketId = users.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("user_stop_typing", { userId: senderId });
      }
    });

    // Handle message read receipt
    socket.on("message_read", ({ senderId, receiverId, messageIds }) => {
      const senderSocketId = users.get(senderId);
      if (senderSocketId) {
        io.to(senderSocketId).emit("messages_read", { 
          readBy: receiverId, 
          messageIds 
        });
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("❌ Client disconnected", socket.id);
      
      // Find and remove user from online users
      for (const [userId, sockId] of users.entries()) {
        if (sockId === socket.id) {
          users.delete(userId);
          onlineUsers.delete(userId);
          
          // Broadcast to all users that this user is offline
          io.emit("user_online", { userId, isOnline: false });
          
          console.log(`User ${userId} went offline`);
        }
      }
    });
  });
};
