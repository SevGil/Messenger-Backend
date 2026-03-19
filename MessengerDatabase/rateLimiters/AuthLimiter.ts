import rateLimit, {ipKeyGenerator} from "express-rate-limit"
import {Request,Response} from "express"
export const authRateLimit = rateLimit({
    windowMs : 10 * 60 * 1000,
    limit : 20,
    keyGenerator : (req: Request) => {
       console.log("Checking limit through cookied and Ip...")
       const ipAddress = ipKeyGenerator(req)
       const userSessionId = req.cookies?.userSessionId
       
       
       return userSessionId ? `${ipAddress} : ${userSessionId}` : ipAddress
    },
    handler : (req : Request, res : Response) => {
        console.log("Too many requests! Disabling...")
        return res.status(429).json({
          message : "Too many requests! Disabling...",
          status : false
        })
    }
})