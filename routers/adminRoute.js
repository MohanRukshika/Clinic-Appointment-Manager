import express from "express";
import { createDoctor } from "../controllers/doctorController.js";
import authentication, { requireAdmin } from "../middleware/authentication.js";

const adminRouter = express.Router();

adminRouter.post("/createDoctor", authentication, requireAdmin, createDoctor);


export default adminRouter;
