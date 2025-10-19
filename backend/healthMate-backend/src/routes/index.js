import express from "express"
import fileRoutes from "./file.routes.js"
import authRoutes from "./auth.routes.js"
const router = express.Router()

router.use("/api/files", fileRoutes)
router.use("/api/auth", authRoutes)
export default router




