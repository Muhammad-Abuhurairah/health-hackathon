import express from "express";
import upload from "../middlewares/multer.js";
import {
  uploadReport,
  getUserFiles,
  deleteFile ,
} from "../controllers/file.controller.js";

const router = express.Router();

router.post("/upload", upload.single("report", uploadReport));
router.get("/user/:userId", getUserFiles)
router.delete("/:fileId", deleteFile )

export default router