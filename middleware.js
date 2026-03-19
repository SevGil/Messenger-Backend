"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authJwt = void 0;
require("dotenv/config");
var jsonwebtoken_1 = require("jsonwebtoken");
var authJwt = function (_a) {
    var res = _a.res, req = _a.req, next = _a.next;
    try {
        var accessToken = req.cookies.accessToken;
        if (!accessToken) {
            throw new Error("Token not provided!");
        }
        var decoded = jsonwebtoken_1.default.verify(accessToken, process.env.SECRET_KEY);
        next();
    }
    catch (e) {
        if (e instanceof Error) {
            console.log("-----------------ERROR---------");
            console.log(e.stack);
            return res.status(401).json({ message: "Invalid/Broken jwt token", status: false });
        }
    }
};
exports.authJwt = authJwt;
