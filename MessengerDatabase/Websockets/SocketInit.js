"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initIo = exports.getIO = void 0;
var socket_io_1 = require("socket.io");
var TestConnection_1 = require("./TestConnection");
var io;
function getIO() {
    if (!io)
        throw new Error("Socket not initialized");
    return io;
}
exports.getIO = getIO;
var initIo = function (httpServer) {
    io = new socket_io_1.Server(httpServer, {
        cors: {
            origin: [
                "http://localhost:5173",
                process.env.FRONTEND_URL
            ].filter(function (o) { return Boolean(o); }),
            credentials: true
        }
    });
    (0, TestConnection_1.testIo)(io);
    io.on("connection", function (socket) {
        console.log("Connected:", socket.id);
    });
};
exports.initIo = initIo;
