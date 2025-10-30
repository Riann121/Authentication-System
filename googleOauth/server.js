import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

const app = express()
const PORT = 3000

app.use(cookieParser())

app.get('/',(req, res)=>{
    res.send("<h1>Google Oauth</h1>");
})

app.get('/user',async(req, res)=>{
    try {
        const sessionCookie = req.cookies.session;
        if(!sessionCookie){
            res.send("<h2>authentication fail. Go login</h2>")
        }
        return res.json({sessionCookie})
    } catch (error) {
        res.json(error)
    }
})

app.listen(PORT,()=>{
    console.log(`server is running at ${PORT}`)
})