import Doctor from "../models/doctor.js";
import { decodeDoctorPhoto, doctorPhotoFields } from "../config/doctorPhotos.js";

export async function createDoctor(req, res) {
    try {
        const newDoctor = new Doctor({
            name: req.body.name,
            specialization: req.body.specialization,
            AvailableDate:req.body.AvailableDate,
            AvailableDays: req.body.AvailableDays,
            availabilityTime: req.body.availabilityTime,
        });
        newDoctor.set(doctorPhotoFields(req.body.doctorImage, newDoctor.name, newDoctor.id));
        await newDoctor.save();
        const { photoBytes, photoContentType, ...doctor } = newDoctor.toObject();
        res.status(201).json(doctor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export async function getDoctorPhoto(req, res) {
    const { id, filename } = req.params;
    if (!/^[a-f\d]{24}$/i.test(id)) return res.sendStatus(404);

    try {
        const legacy = filename === "legacy";
        let photo;
        if (legacy) {
            const doctor = await Doctor.findById(id).select("doctorImage").lean();
            const image = doctor?.doctorImage;
            if (!image) return res.sendStatus(404);
            if (image.startsWith(`/doctors/${id}/photo/`)) {
                return res.redirect(image.split("/").at(-1));
            }
            if (!image.startsWith("data:image/")) return res.sendStatus(404);
            photo = decodeDoctorPhoto(image);
        } else {
            photo = await Doctor.findOne({ _id: id, doctorImage: `/doctors/${id}/photo/${filename}` })
                .select("photoBytes photoContentType");
        }

        if (!photo?.photoBytes) return res.sendStatus(404);

        return res.set({
            "Content-Type": photo.photoContentType,
            "Cache-Control": legacy ? "public, max-age=300" : "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
        }).send(photo.photoBytes);
    } catch {
        return res.sendStatus(500);
    }
}

export async function getAllDoctors(req, res) {
    try {
        const doctors = await Doctor.findWithPhotoUrls();
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export async function getDoctorDetails(req, res) {
    const { id } = req.params;
    if (!/^[a-f\d]{24}$/i.test(id)) {
        return res.status(404).json({ message: "Doctor not found." });
    }

    try {
        const doctor = await Doctor.findById(id)
            .select("name specialization AvailableDays AvailableDate availabilityTime availability")
            .lean();
        if (!doctor) return res.status(404).json({ message: "Doctor not found." });
        return res.json(doctor);
    } catch {
        return res.status(500).json({ message: "Could not load the doctor." });
    }
}

export async function updateDoctor(req, res) {
    try {
        const { name, specialization, AvailableDate, AvailableDays, availabilityTime, doctorImage } = req.body;
        const updates = { name, specialization, AvailableDate, AvailableDays, availabilityTime };
        if (doctorImage !== undefined) {
            const existing = await Doctor.findById(req.params.id).select("name").lean();
            if (!existing) return res.status(404).json({ message: "Doctor not found." });
            Object.assign(updates, doctorPhotoFields(doctorImage, name ?? existing.name, existing._id));
        }
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            updates,
            { returnDocument: "after", runValidators: true }
        );
        if (!doctor) return res.status(404).json({ message: "Doctor not found." });
        return res.json(doctor);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

export async function deleteDoctor(req, res) {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if (!doctor) return res.status(404).json({ message: "Doctor not found." });
        return res.sendStatus(204);
    } catch (error) {
        if (error.name === "CastError") return res.status(400).json({ message: "Invalid doctor ID." });
        return res.status(500).json({ message: "Could not delete the doctor." });
    }
}

