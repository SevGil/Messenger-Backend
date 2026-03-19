"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchMsgLimit = void 0;
var express_rate_limit_1 = require("express-rate-limit");
exports.fetchMsgLimit = (0, express_rate_limit_1.default)({
    windowMs: 10 * 60 * 1000,
    limit: 10,
    keyGenerator: function (req) {
        var _a;
        console.log("Checking limit...");
        var userSessionId = (_a = req.cookies) === null || _a === void 0 ? void 0 : _a.userSessionId;
        var ipAddress = (0, express_rate_limit_1.ipKeyGenerator)(req);
        return userSessionId ? "".concat(ipAddress, " : ").concat(userSessionId) : ipAddress;
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: function (req, res) {
        console.log("Limit reached!");
        return res.status(429).json({ message: "Too many requests, please try again later", status: false });
    }
});
