import "dotenv/config"
import express, {Request,Response} from "express"
import rateLimit from "express-rate-limit"
import {authRateLimit} from "./MessengerDatabase/rateLimiters/AuthLimiter"
import cors from "cors"
import http from "http"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import {initIo} from "./MessengerDatabase/Websockets/SocketInit"
import {signup,login, verifyCreateUserSession} from "./MessengerDatabase/expressApiRoutes/Auth"
import {fetchUsersFn} from "./MessengerDatabase/expressFuncs/FetchUsersFn"
const app = express()
const PORT = process.env.VERCEL_PORT!
const allowedOrigins = ["http//localhost:5173", process.env.FRONTEND_URL!]
app.use(cors({
  origin : allowedOrigins,
  methods : ["GET", "POST"],
  credentials : true
}))
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cookieParser())

//routes
app.post("/signup", authRateLimit, signup)
app.post("/login", authRateLimit,login)
app.get("/verifyCreateUserSession", authRateLimit, verifyCreateUserSession)
app.post("/users", fetchUsersFn)
//Websockets
const server = http.createServer(app)
initIo(server)

server.listen(PORT, () => {
  console.log(`Server running at port ${PORT}!`)
})
