import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))               //use() is generally used to access middleware


app.use(express.json({limit: "16kb"}))       //backend can accept requests of json format upto 16kb
app.use(express.urlencoded({extended: true, limit: "16kb"}))      //lets express accept data from url also
app.use(express.static("public"))      //lets express use assests like images, videos from public folder
app.use(cookieParser())        //lets server perform CRUD operations on browser cookies


export { app }