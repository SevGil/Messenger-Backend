import {pgTable,serial,text,integer} from "drizzle-orm/pg-core"

export const usersTable = pgTable("usersTable",{
  userId : text("userId").primaryKey(),
  username : text("username").notNull().unique(),
  email : text("email").notNull(),
  password : text("password").notNull().unique()
})