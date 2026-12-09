import Doctor from "../models/doctor.js";

export async function createDoctor(req, res) {
    try {
        const newDoctor = new Doctor({
            name: req.body.name,
            specialization: req.body.specialization,
            AvailableDate:req.body.AvailableDate,
            AvailableDays: req.body.AvailableDays,
            availabilityTime: req.body.availabilityTime,
            doctorImage: req.body.doctorImage
        });
        await newDoctor.save();
        res.status(201).json(newDoctor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export async function getAllDoctors(req, res) {
    try {
        const doctors = await Doctor.find();
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

