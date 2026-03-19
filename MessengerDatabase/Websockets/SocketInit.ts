import http from "http"
import { Server } from "socket.io"
import {testIo} from "./TestConnection"

let io: Server

export function getIO(): Server {
  if (!io) throw new Error("Socket not initialized");
  return io;
}

export const initIo = (httpServer: http.Server) => {
  io = new Server(httpServer, {
  cors: {
    origin: [
  "http://localhost:5173",
  process.env.FRONTEND_URL
].filter((o): o is string => Boolean(o)),
    credentials: true
  }
})
 testIo(io)
  io.on("connection", (socket) => {
    console.log("Connected:", socket.id)
    
  })
}

