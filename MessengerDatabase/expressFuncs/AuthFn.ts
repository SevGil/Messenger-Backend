import {db} from "../index"
import {usersTable} from "../schema"
import {eq, and, or} from "drizzle-orm"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import {Request, Response} from "express"

type User = {
  username: string;
  password: string;
  email: string;
}

// removed res param — just sets cookies, doesn't send response
export const storeCookies = (res: Response, tokens: {accessToken: string; refreshToken: string}) => {
  const {accessToken, refreshToken} = tokens
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge : 60 * 1000
  })
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge : 7 * 60 * 60 * 1000
  })
}

// removed res param — throws error instead so caller handles it
export const createAcc = async (user: User) => {
  console.log("Creating acc...")
  const {username, password, email} = user
  const processedInput = {
    username: username.trim(),
    password: password.trim(),
    email: email.trim()
  }
  const hashedPass = await bcrypt.hash(processedInput.password, 10)
  const userId = crypto.randomUUID()
  await db.insert(usersTable).values({
    userId,
    username: processedInput.username,
    password: hashedPass,
    email: processedInput.email
  })
  return userId
}

// removed res param — throws error instead so caller handles it
export const checkAcc = async (user: User) => {
  console.log("Checking acc...")
  const {username, password, email} = user
  const processedInput = {
    username: username.trim(),
    password: password.trim(),
    email: email.trim()
  }
  const result = await db.select().from(usersTable).where(or(
    eq(usersTable.username, processedInput.username),
    eq(usersTable.email, processedInput.email)
  ))
  return result.length > 0
}

export const genTokens = (userId: string) => {
  console.log("Generating tokens...")
  const accessToken = jwt.sign(
    {userId},
    process.env.SECRET_KEY!,
    {expiresIn: "1m"}
  )
  const refreshToken = jwt.sign(
    {userId},
    process.env.REFRESH_KEY!,
    {expiresIn: "7h"}
  )
  return {accessToken, refreshToken}
}

export const fetchAcc = async (req: Request, res: Response) => {
  console.log("Fetching acc...")
  const {username, password, email} = req.body
  const result = await db.select().from(usersTable).where(and(
    eq(usersTable.username, username),
    eq(usersTable.email, email)
  ))
  if (result.length === 0) {
    console.log("Account does not exist!")
    return res.status(404).json({message: "Account does not exist!", status: false})
  }
  const hashedPass = result[0].password
  const isPassMatch = await bcrypt.compare(password, hashedPass)
  if (!isPassMatch) {
    console.log("Passwords do not match!")
    return res.status(401).json({message: "Passwords do not match!", status: false}) // fixed typo
  }
  console.log("Successfully fetched acc!")
  return result[0]
}

