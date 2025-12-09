import { Router } from "express";
import { createTask, deleteTask, getTask, getTasks, updateTask } from "../controllers/tasks.js";

const taskRouter = Router();

// GET ROUTES
taskRouter.get ("/", getTasks); // api/tasks
taskRouter.get ("/:id", getTask); // api/tasks/12345

// POST ROUTES
taskRouter.post ("/add", createTask); // api/tasks/add

// PATCH ROUTES
taskRouter.patch ("/update/:id", updateTask); // api/tasks/update/12345

// DELETE ROUTES
taskRouter.delete ("/delete/:id", deleteTask); // api/tasks/delete/12345

export default taskRouter;
