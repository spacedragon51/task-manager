import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "../Database/connectDB.js";
import Task from "../Database/taskSchema.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
connectDB(String(process.env.MONGO_URI));
app.get("/tasks", async (_, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});
app.post("/tasks", async (req, res) => {
  req.body._id = Math.floor(Math.random()*100).toString()
  const task = await Task.create(req.body);
  res.status(201).json(task);
});
app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
app.delete("/tasks/:id", async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json({ message: "Task deleted" });
});
app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);