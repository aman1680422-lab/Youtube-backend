
//require('dotenv').config({path: './env'})        require syntax of dotenv 
import dotenv from 'dotenv'
import connectDB from './db/dbConn.js';

dotenv.config({ path: './env' })     // specifying path to .env folder




connectDB()














/* approach 1 :- generally not used !!

const app= express()

;(async() => {
    try {
       await mongoose.connect(`${process.env.MONGO_URI} /${DB_NAME}`)
       app.on("error", (error) =>{
        console.log("app is not able to talk to database", error);
       })

       app.listen(process.env.PORT, () =>{
        console.log(`app is listening on ${process.env.PORT}`);
       })

    } catch (error){
        console.error("error:", error)
    }
})()                // IIFE (Immediately Invoked Function Expression) to allow the use of async/await at the top level

*/