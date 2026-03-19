"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRateLimit = void 0;
var express_rate_limit_1 = require("express-rate-limit");
exports.authRateLimit = (0, express_rate_limit_1.default)({
    windowMs: 10 * 60 * 1000,
    limit: 20,
    keyGenerator: function (req) {
        var _a;
        console.log("Checking limit through cookied and Ip...");
        var ipAddress = (0, express_rate_limit_1.ipKeyGenerator)(req);
        var userSessionId = (_a = req.cookies) === null || _a === void 0 ? void 0 : _a.userSessionId;
        return userSessionId ? "".concat(ipAddress, " : ").concat(userSessionId) : ipAddress;
    },
    handler: function (req, res) {
        console.log("Too many requests! Disabling...");
        return res.status(429).json({
            message: "Too many requests! Disabling...",
            status: false
        });
    }
});
