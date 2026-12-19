import mongoose from 'mongoose'
import { DB_NAME } from '../constants.js'


// this method is usually used in industry
const connectDB = async () => {
    try {
        const connectionInstance= await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
        console.log(`\n MongoDb connected successfully !!! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONGODB connection error", error);
        process.exit(1)
    }

}

export default connectDB