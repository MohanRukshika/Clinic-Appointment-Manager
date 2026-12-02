import express from "express";
import { createAppointment,getAllAppointments, updateAppointmentStatus,updateAppointment,deleteAppointment,getAppointmentById} from "../controllers/appointmentController.js";

const appointmentRouter = express.Router();

appointmentRouter.post("/bookAppointment", createAppointment);
appointmentRouter.get("/getAllAppointments", getAllAppointments);
appointmentRouter.put("/updateAppointment/:appointmentID", updateAppointment);
appointmentRouter.delete("/deleteAppointment/:appointmentID", deleteAppointment);
appointmentRouter.get("/getAppointmentById/:appointmentID", getAppointmentById);
appointmentRouter.put("/updateAppointmentStatus/:appointmentID", updateAppointmentStatus);

export default appointmentRouter;