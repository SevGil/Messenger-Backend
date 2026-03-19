"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersTable = void 0;
var pg_core_1 = require("drizzle-orm/pg-core");
exports.usersTable = (0, pg_core_1.pgTable)("usersTable", {
    userId: (0, pg_core_1.text)("userId").primaryKey(),
    username: (0, pg_core_1.text)("username").notNull().unique(),
    email: (0, pg_core_1.text)("email").notNull(),
    password: (0, pg_core_1.text)("password").notNull().unique()
});
