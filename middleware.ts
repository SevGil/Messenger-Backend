import "dotenv/config"
import express, {Request, Response,NextFunction} from "express"
import cors from "cors"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import crypto from "crypto"
import cookieParser from "cookie-parser"

type ExpressParamsTypes = {
  req : Request,
  res : Response,
  next : NextFunction
}


export const authJwt = ({res,req,next} : ExpressParamsTypes) => {
  try{
  const accessToken = req.cookies.accessToken
  
  if(!accessToken){
    throw new Error("Token not provided!")
  }
  let decoded = jwt.verify(accessToken,process.env.SECRET_KEY!)
  
  next()
  
  }catch(e){
    if(e instanceof Error){
      console.log("-----------------ERROR---------")
      console.log(e.stack)
      return res.status(401).json({message : "Invalid/Broken jwt token", status : false})
    }
  }
}