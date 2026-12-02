import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: {
        type: String,
        required: true,
    },
    specialization: {
        type: String,
        required: true,
    },
    AvailableDays: {
        type: [String],
        required: true,
    },
    availabilityTime: {
        type: String,
        required: true,
    },
    doctorImage:{
        type: String,
        required: true,
    }
});

const Doctor = mongoose.model("Doctor", doctorSchema);

export default Doctor;