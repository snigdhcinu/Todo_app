import { Router } from "express";
import { createUser, deleteUser, getUserByIdOrEmail, getUsers, updateUser } from "../controllers/users.js";

const userRouter = Router();

// GET ROUTES
userRouter.get("/", getUsers); // api/users
userRouter.get("/:identifier", getUserByIdOrEmail); // api/users/12345 or api/users/user@example.com

// POST ROUTES
userRouter.post("/add", createUser); // api/users/add

// PATCH ROUTES
userRouter.patch("/update/:id", updateUser); // api/users/update/12345

// DELETE ROUTES
userRouter.delete("/delete/:id", deleteUser); // api/users/delete/12345

export default userRouter;
