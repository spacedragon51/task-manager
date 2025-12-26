import mongoose from "mongoose";
const taskSchema = new mongoose.Schema({
    _id: Number,
    title: String,
    description: String,
    status: String,
    duedate: String,
});
const Task = mongoose.model("Task", taskSchema);
export default Task;