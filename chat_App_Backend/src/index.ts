import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import cookieParser from "cookie-parser";
import messageRoutes from "./routes/messageRoutes";
import { apiLimiter } from "./middlewares/rateLimiter";

import { socketHandler } from "./sockets/socket";
import { Server } from 'socket.io';


dotenv.config();
const PORT = process.env.PORT || 5000;

// Create an Express app
const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173/", // React frontend
    credentials: true,
  },
});

socketHandler(io); // bind socket logic


app.use(cors({
  origin: "http://localhost:5173", // frontend origin
  credentials: true
}));

// middleware to parse JSON bodies
app.use(express.json());
app.use(cookieParser());

// Apply rate limiting to all API routes
app.use("/api", apiLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);


server.listen(PORT, async () => {
    await connectDB()
        .then(() => {
            console.log(`Server is running on port ${PORT}`);
        }
        )
        .catch((error) => {
            console.error("Database connection failed:", error);
            process.exit(1);
        })
});
