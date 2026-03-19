"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchUsersFn = void 0;
var index_1 = require("../index");
var schema_1 = require("../schema");
var fetchUsersFn = function (req, res) {
    var searchInput = req.body.searchInput;
    var inputTrimmed = searchInput.trim();
    try {
        var fetchedUsers = yield index_1.db.select().from(schema_1.usersTable);
        var filteredUsers = fetchedUsers.filter(n, function (User) { return n.username ===
            inputTrimmed; });
        if (filteredUsers.length === 0) {
            console.log("No users match");
            return res.status(204).json({ message: "No users match", status: true });
        }
        console.log(JSON.stringify(filteredUsers, null, 2));
        return res.status(200).json({ message: "Found users match!", status: true });
    }
    catch (e) {
        if (e instanceof Error) {
            console.log("----------------ERROR-----------");
            console.log("Message : ", e.message);
            console.log("Cause : ", e.cause);
            return res.status(400).json({ message: e.message, status: false });
        }
    }
};
exports.fetchUsersFn = fetchUsersFn;
