import { Router } from "express";
import taskRouter from "./tasks.js";

const api = Router ();

api.use ("/tasks", taskRouter); // api/tasks

export default api;