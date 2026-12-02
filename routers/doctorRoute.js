import express from "express";
import { createDoctor,getAllDoctors } from "../controllers/doctorController";

const doctorRouter = express.Router();

doctorRouter.post("/createDoctor", createDoctor);
doctorRouter.get("/getAllDoctors", getAllDoctors);

export default doctorRouter;