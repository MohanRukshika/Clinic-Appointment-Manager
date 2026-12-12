import mongoose from "mongoose";
import "dotenv/config";
import { doctorPhotoFields } from "./config/doctorPhotos.js";
import Doctor from "./models/doctor.js";

try {
    await mongoose.connect(process.env.mongodbURI, { serverSelectionTimeoutMS: 10000 });
    const doctors = Doctor.find({ doctorImage: /^data:image\// }).select("name doctorImage").lean().cursor();
    let migrated = 0;
    for await (const doctor of doctors) {
        try {
            const photo = doctorPhotoFields(
                doctor.doctorImage, doctor.name, doctor._id, doctor._id.getTimestamp().getTime(),
            );
            const result = await Doctor.updateOne(
                { _id: doctor._id, doctorImage: doctor.doctorImage },
                { $set: photo },
            );
            migrated += result.modifiedCount;
        } catch (error) {
            process.exitCode = 1;
            console.error(`Could not migrate doctor ${doctor._id}: ${error.message}`);
        }
    }
    console.log(`Migrated ${migrated} doctor photos.`);
} catch (error) {
    console.error(error.message.replace(/(?:mongodb(?:\+srv)?:\/\/)[^\s]+/g, "[MongoDB connection string]"));
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
