import express from "express";
const router = express.Router();

import { createUser, loginUser } from "../controllers/AuthController.js";

// const { loginUser } = require("../controllers/AuthController.js");
// improt {login}

router.post("/sign-up", createUser);
// router.get("/getUsers", getAllUsers)\
router.post("/login", loginUser);
// module.exports = router;
export default router;
