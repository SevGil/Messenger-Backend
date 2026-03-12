"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.test2 = void 0;
var pg_core_1 = require("drizzle-orm/pg-core");
exports.test2 = (0, pg_core_1.pgTable)("test2", {
    testId: (0, pg_core_1.serial)("testId").primaryKey(),
    testText: (0, pg_core_1.text)("testText").notNull(),
    testInteger: (0, pg_core_1.integer)("testInteger").notNull()
});
