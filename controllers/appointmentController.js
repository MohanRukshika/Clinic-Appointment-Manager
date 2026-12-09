import Patient from "../models/patient.js";
import Counter from "../models/counter.js";
import Doctor from "../models/doctor.js";

export async function createAppointment(req, res) {
    try {
        const counter = await Counter.findByIdAndUpdate(
            "appointment",
            { $inc: { sequence: 1 } },
            { upsert: true, new: true }
        );

        const appointmentID = `APT-${String(counter.sequence).padStart(4, "0")}`;

        const newAppointment = new Patient({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            age: req.body.age,
            phoneNumber: req.body.phoneNumber,
            appointmentDate: req.body.appointmentDate,
            appointmentTime: req.body.appointmentTime,
            doctorName: req.body.doctorName,
            appointmentID
        });

        const savedAppointment = await newAppointment.save();

        return res.status(201).json({
            message: "Appointment created successfully",
            appointment: savedAppointment
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }

        return res.status(500).json({ message: "Could not create appointment" });
    }
}

export async function getAllAppointments(req, res) {
    try {
        const appointments = await Patient.find();
        return res.status(200).json(appointments);
    } catch (error) {
        return res.status(500).json({ message: "Could not fetch appointments" });   
    }
}

export async function getAppointmentById(req, res) {
    try {
        const appointment = await Patient.findOne({
            appointmentID: req.params.appointmentID
        });
        if(!appointment) {
            return res.status(404).json({message:"Appointment not found"});
        }
        return res.status(200).json(appointment)
    
    }catch(error){
        return res.status(500).json({message:"Could not fetch appointment"})
    }
}

export async function updateAppointment(req, res) {
    try {
        const updates = {};
        for (const field of ["firstName", "lastName", "email", "age", "phoneNumber", "appointmentDate", "appointmentTime", "doctorName", "appointmentStatus"]) {
            if (req.body[field] !== undefined) updates[field] = req.body[field];
        }
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "Provide at least one appointment field to update" });
        }
        const appointment = await Patient.findOneAndUpdate(
            { appointmentID: req.params.appointmentID },
            { $set: updates },
            { new: true, runValidators: true }
        )
        if (!appointment) return res.status(404).json({ message: "Appointment not found" });
        return res.status(200).json({message:"Appointment updated successfully", appointment})

    }catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: "Could not update appointment" });
    }
}

export async function deleteAppointment(req, res) {
    try { 
        const appointment = await Patient.deleteOne({
            appointmentID:req.params.appointmentID
        })
        if (appointment.deletedCount === 0) return res.status(404).json({ message: "Appointment not found" });
        return res.status(200).json({message:"Appointment deleted successfully", appointment})
    }catch (error) {
        return res.status(500).json({ message: "Could not delete appointment" });
    }
}

export async function getAppointmentsByDoctor(req, res) {
    try {
        const appointments = await Patient.find({
            doctorName: req.params.doctorName
        });
        if(!appointments || appointments.length === 0) {
            return res.status(404).json({message:"No appointments found for this doctor"});
        }
        return res.status(200).json(appointments);
    }catch (error) {
        return res.status(500).json({ message: "Could not fetch appointments for this doctor" });
    }
}

export async function updateAppointmentStatus(req, res) {
    try {
        const appointment = await Patient.findOneAndUpdate(
            {appointmentID: req.params.appointmentID},
            {appointmentStatus: req.body.appointmentStatus},
            { new: true, runValidators: true }
        );
        if (!appointment) return res.status(404).json({ message: "Appointment not found" });
        return res.status(200).json({message: "Appointment status updated successfully", appointment});

    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: "Could not update appointment status" });
    }
}


export async function searchAppointment(req, res) {
    try {
        const { specialization, doctorName, appointmentDate } = req.query;

        const filter = {};

        // Filter by specialization
        if (specialization) {
            filter.specialization = {
                $regex: specialization,
                $options: "i"
            };
        }

        // Filter by preferred doctor
        if (doctorName) {
            filter.name = {
                $regex: doctorName,
                $options: "i"
            };
        }

        // Filter by appointment date
        if (appointmentDate) {
            const startDate = new Date(`${appointmentDate}T00:00:00`);
            const endDate = new Date(`${appointmentDate}T23:59:59.999`);

            filter.AvailableDate = {
                $gte: startDate,
                $lte: endDate
            };
        }

        const appointments = await Doctor.find(filter);

        res.status(200).json(appointments);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error searching appointments"
        });
    }
}

