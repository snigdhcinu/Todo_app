import mongoose   from "mongoose";
import TaskSchema from "../schemas/task.js";

const Task = mongoose.models?.Task || mongoose.model("Task", TaskSchema);

export default Task;
