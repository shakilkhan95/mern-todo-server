import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectMongoDB } from "./config/db.js";
import { ObjectId } from "mongodb";

const app = express();
const port = process.env.PORT;
const clientUrl = process.env.BASE_URL_CLIENT;

app.use(
  cors({
    origin: clientUrl,
  }),
);
app.use(express.json());

app.get("/todos/:userId", async (req, res, next) => {
  const { userId } = req.params;
  if(!userId) return res.status(400).json({ message: "User ID is required" });
  try {
    const db = await connectMongoDB();
    const todos = await db.collection("todos").find({ userId }).toArray();
    res.json(todos);
  } catch (err) {
    next(err);
  }
});

app.get("/todos/:userId/:todoId", async (req, res, next) => {
  const { userId, todoId } = req.params;
  if(!userId || !todoId) return res.status(400).json({ message: "User ID and Todo ID are required" });
  try {
    const db = await connectMongoDB();
    const todo = await db.collection("todos").findOne({ userId, _id: new ObjectId(todoId) });
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

app.post("/todos", async (req, res, next) => {
  try {
    const todo = req.body;
    const db = await connectMongoDB();
    const result = db.collection("todos").insertOne(todo);
    res.status(201).json({
      message: "Created todo",
      id: result.insertedId,
    });
  } catch (err) {
    next(err);
  }
});

app.listen(port, () => {
  console.log(`Server is running on ${port}.`);
});
