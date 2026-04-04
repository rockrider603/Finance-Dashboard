import express from "express";

import { deleteUser, updateUser, createUser, getUsers } from "../controller/user.controller.js";
import { authorizeRoles } from "../middleware/auth.middleware.js";

const router=express.Router();

//ONLY ADMIN CAN PERFORM USER TASKS.

//only an admin can create a new user.
router.post("/",authorizeRoles("admin"),createUser);

//only admin can delete user.
router.delete("/:id",authorizeRoles("admin"),deleteUser);

//only admin can get user.
router.get("/",authorizeRoles("admin"),getUsers);

//only admin can update user
router.put("/:id",authorizeRoles("admin"),updateUser);

export default router;