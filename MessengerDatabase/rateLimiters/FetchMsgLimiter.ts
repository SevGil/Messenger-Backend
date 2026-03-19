import rateLimit, {ipKeyGenerator} from "express-rate-limit"
import {Request,Response} from "express"

export const fetchMsgLimit = rateLimit({
    windowMs : 10 * 60 * 1000,
    limit : 10,
    keyGenerator : (req : Request) => {
      console.log("Checking limit...")
      const userSessionId = req.cookies?.userSessionId
      const ipAddress = ipKeyGenerator(req)
      return userSessionId ? `${ipAddress} : ${userSessionId}` : ipAddress
    },
    standardHeaders : "draft-8",
    legacyHeaders : false,
    handler : (req : Request, res : Response) => {
        console.log("Limit reached!")
        return res.status(429).json({message : "Too many requests, please try again later", status : false})
    }
})