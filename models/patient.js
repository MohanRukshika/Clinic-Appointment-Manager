import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
    bookedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        index: true,
        immutable: true
    },
    firstName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    appointmentDate:{
        type: Date,
        required: true
    },
    appointmentTime:{
        type: String,
        required: true
    },
    doctorName:{
        type: String,
        required: true
    },
    appointmentStatus:{
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled'],
        default: 'Scheduled'
    },
    appointmentID: {
        type: String,
        required: true,
        unique: true
}
});

const Patient = mongoose.model('Patient', patientSchema);

export default Patient;
