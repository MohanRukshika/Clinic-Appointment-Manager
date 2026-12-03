import e from 'express';
import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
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