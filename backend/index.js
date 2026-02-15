import express from "express"
import dotenv from "dotenv"
import connectDb from "./src/config/db.js"

const app = express()
app.use(express.json())
const PORT = process.env.PORT || 5000
dotenv.config()

app.listen(PORT , ()=>{
   console.log(`Server Is Running On This Port : ${PORT}`)
   connectDb()
})

