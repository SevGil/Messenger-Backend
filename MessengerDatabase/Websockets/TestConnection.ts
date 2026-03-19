/*import {getIO} from "./SocketInit"
const io = getIO()

const testIo = io.of("/test")
export const testSocket = testIo.on("test", () => {
    console.log("Test socket works!")
})*/
import {Server} from "socket.io"
export const testIo = (io : Server) => {
    const testIo = io.of("/test")
    testIo.on("connection", (socket) => {
  console.log("Tested:", socket.id)
})
}