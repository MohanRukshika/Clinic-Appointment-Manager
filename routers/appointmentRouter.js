import express from "express";
import { createAppointment} from "../controllers/appointmentController.js";

const appointmentRouter = express.Router();

appointmentRouter.post("/bookAppointment", createAppointment);

export default appointmentRouter;