"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testIo = void 0;
var testIo = function (io) {
    var testIo = io.of("/test");
    testIo.on("connection", function (socket) {
        console.log("Tested:", socket.id);
    });
};
exports.testIo = testIo;
