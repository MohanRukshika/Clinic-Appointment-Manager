import { randomBytes } from "node:crypto";

const extensions = { jpeg: "jpg", png: "png", webp: "webp" };

export function decodeDoctorPhoto(image) {
    const match = typeof image === "string" && /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(image);
    if (!match) {
        throw new Error("Choose a JPG, PNG, or WebP photo.");
    }

    const [, format, encoded] = match;
    const bytes = Buffer.from(encoded, "base64");
    if (!bytes.length || bytes.length > 2 * 1024 * 1024) {
        throw new Error("Choose a photo that is 2 MB or smaller.");
    }
    return { photoBytes: bytes, photoContentType: `image/${format}`, extension: extensions[format] };
}

export function doctorPhotoFields(image, name, doctorID, timestamp = Date.now()) {
    const { extension, ...photo } = decodeDoctorPhoto(image);
    const prefix = String(name ?? "").normalize("NFKD").replace(/[^a-zA-Z]/g, "").slice(0, 2).toLowerCase() || "dr";
    const suffix = randomBytes(6).toString("hex");
    const filename = `${prefix}-${timestamp}-${suffix}.${extension}`;
    return {
        doctorImage: `/doctors/${doctorID}/photo/${filename}`,
        ...photo,
    };
}
