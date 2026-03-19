"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
var express_1 = require("express");
var AuthLimiter_1 = require("./MessengerDatabase/rateLimiters/AuthLimiter");
var cors_1 = require("cors");
var http_1 = require("http");
var helmet_1 = require("helmet");
var cookie_parser_1 = require("cookie-parser");
var SocketInit_1 = require("./MessengerDatabase/Websockets/SocketInit");
var Auth_1 = require("./MessengerDatabase/expressApiRoutes/Auth");
var FetchUsersFn_1 = require("./MessengerDatabase/expressFuncs/FetchUsersFn");
var app = (0, express_1.default)();
var PORT = process.env.VERCEL_PORT;
var allowedOrigins = ["http//localhost:5173", process.env.FRONTEND_URL];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true
}));
app.use((0, helmet_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
//routes
app.post("/signup", AuthLimiter_1.authRateLimit, Auth_1.signup);
app.post("/login", AuthLimiter_1.authRateLimit, Auth_1.login);
app.get("/verifyCreateUserSession", AuthLimiter_1.authRateLimit, Auth_1.verifyCreateUserSession);
app.post("/users", FetchUsersFn_1.fetchUsersFn);
//Websockets
var server = http_1.default.createServer(app);
(0, SocketInit_1.initIo)(server);
server.listen(PORT, function () {
    console.log("Server running at port ".concat(PORT, "!"));
});
