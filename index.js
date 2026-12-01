import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectMongoDB } from "./config/db.js";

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
