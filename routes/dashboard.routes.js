import express from "express";

import { catergorySummary,totalExpenses,totalIncome } from "../controller/dashboard.controller.js";
import { authorizeRoles } from "../middleware/auth.middleware.js";

const router=express.Router();

//Everyone can view dashboard
router.get("/income",authorizeRoles("admin","analyst","viewer"),totalIncome);
router.get("/catergories",authorizeRoles("admin","analyst","viewer"),catergorySummary);
router.get("/expenses",authorizeRoles("admin","analyst","viewer"),totalExpenses);

export default router;