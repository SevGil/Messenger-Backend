import {Response,Request} from "express"
import {db} from "../index"
import {usersTable} from "../schema"

type User = {
    userId : string;
    username : string;
    password : string;
    email : string;
}

export const fetchUsersFn = async (req : Request, res : Response) =>{
    const {searchInput} = req.body
    const inputTrimmed = searchInput.trim()
    try{
      const fetchedUsers = await db.select().from(usersTable)
      const filteredUsers = fetchedUsers.filter((n:User) => n.username===inputTrimmed)
      if(filteredUsers.length === 0){
        console.log("No users match")
          return res.status(204).json({message : "No users match", status : true})
      }
      console.log(JSON.stringify(filteredUsers,null,2))
    return res.status(200).json({message : "Found users match!", status : true})
    }catch(e){
      if(e instanceof Error){
          console.log("----------------ERROR-----------")
          console.log("Message : ",  e.message)
          console.log("Cause : ", e.cause)
          return res.status(400).json({message : e.message, status : false})
      }
    }
}