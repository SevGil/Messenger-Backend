import express, {Request,Response} from "express"
import cors from "cors"
import {db} from "./testDatabase/index"
import {test2} from "./testDatabase/schema"
const app = express()
app.use(cors({
  origin : "http://localhost:5173",
  methods : ["GET", "POST"],
  credentials : true
}))
app.use(express.json())
app.use(express.urlencoded({extended : true}))

const Test = {
  testText : "Test",
  testInteger : 10
}

app.get("/test", async (req : Request, res : Response) => {
  console.log("Testing...")
  const result = await db.insert(test2).values({testText : "Test",
  testInteger : 10})
  return res.status(200).json({message : "Test successful!", status : true})
})

app.listen(5000, () => {
  console.log("API RUNNING AT PORT 5000")
})