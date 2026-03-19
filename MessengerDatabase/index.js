"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.client = void 0;
var postgres_js_1 = require("drizzle-orm/postgres-js");
var postgres_1 = require("postgres");
var schema = require("./schema");
require("dotenv/config");
exports.client = (0, postgres_1.default)(process.env.DATABASE_URL, {
    ssl: "secure",
    prepare: false
});
exports.db = (0, postgres_js_1.drizzle)(exports.client, { schema: schema });
