import express from "express";
import { createDoctor, deleteDoctor, updateDoctor } from "../controllers/doctorController.js";
import authentication, { requireAdmin } from "../middleware/authentication.js";

const adminRouter = express.Router();

adminRouter.post("/createDoctor", authentication, requireAdmin, createDoctor);
adminRouter.put("/doctors/:id", authentication, requireAdmin, updateDoctor);
adminRouter.delete("/doctors/:id", authentication, requireAdmin, deleteDoctor);


export default adminRouter;
