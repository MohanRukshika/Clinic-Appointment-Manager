import express from "express"
import dotenv from "dotenv";
import mongoose from "mongoose";
import appointmentRouter from "./routers/appointmentRouter.js";
import doctorRouter from "./routers/doctorRoute.js";

let app = express();
dotenv.config(); //reads env file and sets the environment variables and parse the values into process.env object

const mongodbURI = process.env.mongodbURI;

mongoose.connect(mongodbURI).then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB", err);
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});

app.use(express.json());

app.use("/api/appointments", appointmentRouter);
app.use("/api/doctors", doctorRouter);