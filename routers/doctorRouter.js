import express from "express";
import { getAllDoctors } from "../controllers/doctorController.js";

const doctorRouter = express.Router();

// Doctor profiles are needed by signed-in patients when booking an appointment.
doctorRouter.get("/", getAllDoctors);

export default doctorRouter;
