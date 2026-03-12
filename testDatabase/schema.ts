import {pgTable,serial,text,integer} from "drizzle-orm/pg-core"

export const test2 = pgTable("test2", {
  testId : serial("testId").primaryKey(),
  testText : text("testText").notNull(),
  testInteger : integer("testInteger").notNull()
})