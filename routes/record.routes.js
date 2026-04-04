import express from "express";

import { deleteRecord,updateRecord,getRecord,createRecord } from "../controller/record.controller.js";
import { authorizeRoles } from "../middleware/auth.middleware.js";

const router=express.Router();

//only an admin can create a new record.
router.post("/",authorizeRoles("admin"),createRecord);

//only admin can delete record.
router.delete("/:id",authorizeRoles("admin"),deleteRecord);

//only admin,analyst can get record.
router.get("/",authorizeRoles("admin","analyst"),getRecord);

//only admin can update record
router.put("/:id",authorizeRoles("admin"),updateRecord);

export default router;