import { Server, Socket } from "socket.io";

const users = new Map<string, string>(); // userId -> socketId

export const socketHandler = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    console.log("⚡ New client connected", socket.id);

    // Listen for user to send their userId (to identify them)
    socket.on("setup", (userId: string) => {
      users.set(userId, socket.id);
      console.log(`User ${userId} connected with socket ${socket.id}`);
    });

    // Handle sending a message
    socket.on("send_message", ({ senderId, receiverId, content }) => {
      const receiverSocketId = users.get(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive_message", {
          senderId,
          content,
          timestamp: new Date(),
        });
        console.log(`Message sent from ${senderId} to ${receiverId}`);
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("❌ Client disconnected", socket.id);
      for (const [userId, sockId] of users.entries()) {
        if (sockId === socket.id) users.delete(userId);
      }
    });
  });
};
