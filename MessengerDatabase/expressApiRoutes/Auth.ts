import {Request, Response} from "express"
import {checkAcc, genTokens, createAcc, storeCookies, fetchAcc} from "../expressFuncs/AuthFn"
import crypto from "crypto"
import jwt from "jsonwebtoken"

export const signup = async (req: Request, res: Response) => {
  try {
    const {username, password, email} = req.body
    const user = {username, password, email}

    const isAccExist = await checkAcc(user)
    if (isAccExist) {
      console.log("Account already exists!")
      return res.status(403).json({message: "Account already exists with the given fields!", status: false})
    }

    const userId = await createAcc(user) // fixed: await added
    const tokens = genTokens(userId)
    storeCookies(res, tokens) // fixed: actually calling storeCookies now

    console.log("Sign up successful!")
    return res.status(201).json({message: "Sign up successful!", status: true})
  } catch (e) {
    if (e instanceof Error) {
      console.log("----------------ERROR----------------")
      console.log(e.stack)
      return res.status(400).json({message: e.message, status: false})
    }
  }
}

export const login = async (req: Request, res: Response) => { // fixed: async added
  try {
    const {username, password, email} = req.body
    const user = {username, password, email}

    const isAccExist = await checkAcc(user) // fixed: await added
    if (!isAccExist) {
      console.log("Account does not exist!")
      return res.status(404).json({message: "Account does not exist!", status: false})
    }

    const fetchedUser = await fetchAcc(req, res) // fixed: await added
    const userId = fetchedUser.userId
    const tokens = genTokens(userId)
    storeCookies(res, tokens) // fixed: actually calling storeCookies now
    return res.status(200).json({message: "Log in successful!", fetchedUser, status: true})
  } catch (e) {
    if (e instanceof Error) {
      console.log("----------------ERROR----------------")
      console.log(e.stack)
      return res.status(400).json({message: e.message, status: false})
    }
  }
}
export const verifyCreateUserSession = (req : Request, res : Response) => {
    console.log("verfying/creating user session...")
     const refreshToken = req.cookies?.refreshToken
     console.log(refreshToken)
    if(!refreshToken){
      console.log("User not authorized!")
      res.cookie("userSessionId", userSessionId, {
          httpOnly : true,
          secure : false,
          sameSite : "lax"
      })
      return res.status(401).json({message : "User not authorized", status :
      false})
    }
    console.log("User has valid session!")
    const decoded = jwt.verify(refreshToken,process.env.REFRESH_KEY!)
    const userSessionId = crypto.randomUUID()
    const accessToken = jwt.sign(
      {userId : decoded.userId},
      process.env.SECRET_KEY!,
      {expiresIn: "1m"}
      )
    res.cookie("userSessionId", userSessionId, {
          httpOnly : true,
          secure : false,
          sameSite : "lax"
      })
      res.cookie("accessToken", accessToken, {
          httpOnly : true,
          secure : false,
          sameSite : "lax"
      })
    return res.status(200).json({message : "User has valid credentials!", status
    : true})
     
}