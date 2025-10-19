import cloudinary from "../services/cloudinary.js";
import fs from "fs";
import file from "../models/file.model.js"


export const uploadReport = async (req, res) => {
  try {

    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const userId = req.body.userId;
    if (!userId) return res.status(400).json({ message: "userId is required" });

    // Upload local file to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "auto",
      folder: "healthmate_reports",
    });

    // Save to MongoDB
    const fileDoc = await file.create({
      userId,
      fileUrl: result.secure_url,
      cloudinaryId: result.public_id,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
    });

    // Delete local temp file
    fs.unlinkSync(req.file.path);

    return res.status(201).json({ message: "File uploaded", file: fileDoc });
  } catch (err) {
    console.error("uploadReport error:", err);
    // attempt to remove local file if exists
    if (req.file?.path) {
      try { fs.unlinkSync(req.file.path); } catch (e) {}
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getUserFiles = async (req, res) => {
  try {
    const { userId } = req.params;
    const files = await File.find({ userId }).sort({ uploadedAt: -1 });
    return res.status(200).json(files);
  } catch (err) {
    console.error("getUserFiles error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete file
export const deleteFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    // delete from Cloudinary
    await cloudinary.uploader.destroy(file.cloudinaryId, { resource_type: "auto" });

    // delete DB record
    await file.deleteOne();

    return res.status(200).json({ message: "File deleted" });
  } catch (err) {
    console.error("deleteFile error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};