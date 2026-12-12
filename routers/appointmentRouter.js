import express from "express";
import { createAppointment,getAllAppointments, updateAppointmentStatus,updateAppointment,deleteAppointment,getAppointmentById, searchAppointment} from "../controllers/appointmentController.js";
import authentication, { requireAdmin } from "../middleware/authentication.js";
import { getMyAppointments, updateMyAppointment } from "../controllers/appointmentController.js";

const appointmentRouter = express.Router();

appointmentRouter.post("/bookAppointment", authentication, createAppointment);
appointmentRouter.get("/mine", authentication, getMyAppointments);
appointmentRouter.patch("/mine/:appointmentID", authentication, updateMyAppointment);
appointmentRouter.get("/getAllAppointments", authentication, requireAdmin, getAllAppointments);
appointmentRouter.put("/updateAppointment/:appointmentID", authentication, requireAdmin, updateAppointment);
appointmentRouter.delete("/deleteAppointment/:appointmentID", authentication, requireAdmin, deleteAppointment);
appointmentRouter.get("/getAppointmentById/:appointmentID", authentication, requireAdmin, getAppointmentById);
appointmentRouter.put("/updateAppointmentStatus/:appointmentID", authentication, requireAdmin, updateAppointmentStatus);
appointmentRouter.get("/search", searchAppointment);

export default appointmentRouter;
