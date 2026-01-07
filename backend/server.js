import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser';


const app = express()
dotenv.config();

app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:["POST","GET","PUT","DELETE"],
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())


app.get("/",(req,res) =>{
    res.send("api working kaushal....")
})

const port = process.env.PORT || 3000;

app.listen(port,() =>{
    console.log(`server run at http://localhost:${port}`)
})