import "dotenv/config";
import {MongoClient} from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

if(!uri){
    console.log("MONGODB_URI is missing. Add it in .env file.")
}

const client = new MongoClient(uri);
let db;

export const connectMongoDB = async () => {
    if(!db){
        try {
            await client.connect();
            console.log("MongoDB connected successfully")
            db = client.db(dbName);
        }
        catch(error){
            throw new Error("Connection to mongoDB is failed!")
        }
    }
    return db;
}