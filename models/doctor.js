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
    AvailableDate : {
        type:Date,
        required:true
    },
    availabilityTime: {
        type: String,
        required: true,
    },
    doctorImage:{
        type: String,
        required: true,
    },
    photoBytes: { type: Buffer, select: false },
    photoContentType: { type: String, select: false },
    availability:{
        type:Boolean,
        required:true,
        default:true
    }
});

doctorSchema.statics.findWithPhotoUrls = function (filter = {}) {
    return this.aggregate([
        { $match: filter },
        {
            $set: {
                doctorImage: {
                    $cond: [
                        { $regexMatch: { input: { $ifNull: ["$doctorImage", ""] }, regex: /^data:image\// } },
                        { $concat: ["/doctors/", { $toString: "$_id" }, "/photo/legacy"] },
                        "$doctorImage",
                    ],
                },
            },
        },
        { $unset: ["photoBytes", "photoContentType"] },
    ]);
};

const Doctor = mongoose.model("Doctor", doctorSchema);

export default Doctor;
