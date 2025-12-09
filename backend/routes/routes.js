import { Router } from "express";
import taskRouter from "./tasks.js";
import userRouter from "./users.js";

const api = Router ();

api.use ("/tasks", taskRouter); // api/tasks
api.use ("/users", userRouter); // api/users

export default api;