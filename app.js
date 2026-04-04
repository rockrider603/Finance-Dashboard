import cors from "cors";
import express from "express";

import userRoutes from "/routes/user.routes";
import recordRoutes from "/routes/record.routes";
import dashboardRoutes from  "/routes/dashboard.routes";

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/users",userRoutes);
app.use("/api/records",recordRoutes);
app.use("/api/dashboard",dashboardRoutes);

export default app;