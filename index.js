import express from "express"
import dotenv from "dotenv";
import mongoose from "mongoose";
import appointmentRouter from "./routers/appointmentRouter.js";
import adminRouter from "./routers/adminRoute.js";
import userRouter from "./routers/userRoute.js";
import doctorRouter from "./routers/doctorRouter.js";
import cors from "cors";

let app = express();
dotenv.config(); //reads env file and sets the environment variables and parse the values into process.env object

const mongodbURI = process.env.mongodbURI;

mongoose.connect(mongodbURI).then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB", err);
});

// Base64 adds about one third to the original photo size.
const doctorPhotoJson = express.json({ limit: "3mb" });
app.post("/api/admin/createDoctor", doctorPhotoJson);
app.put("/api/admin/doctors/:id", doctorPhotoJson);
app.use(express.json());
app.use(cors());
app.use("/api/appointments", appointmentRouter);
app.use("/api/admin", adminRouter);
app.use("/api/users", userRouter);
app.use("/api/doctors", doctorRouter);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});

//http://localhost:3000/api/users/loginUser
