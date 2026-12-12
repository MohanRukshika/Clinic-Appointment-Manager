import express from "express";
import { getAllDoctors, getDoctorDetails, getDoctorPhoto } from "../controllers/doctorController.js";

const doctorRouter = express.Router();

// Doctor profiles are needed by signed-in patients when booking an appointment.
doctorRouter.get("/", getAllDoctors);
doctorRouter.get("/:id", getDoctorDetails);
doctorRouter.get("/:id/photo/:filename", getDoctorPhoto);

export default doctorRouter;
