import express from "express";
import { changePass, forgetPass, loginUser, logoutUser, registerUser, verification, verifyOTP } from "../controllers/userController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import { userSchema, validator } from "../validator/validator.js";

const router = express.Router();
router.post("/register",validator(userSchema), registerUser);
router.post("/verify", verification);
router.post("/login", loginUser);
router.post("/logout", isAuthenticated, logoutUser);
router.post("/forgetPass", forgetPass);
router.post("/verifyOtp/:email", verifyOTP);
router.post("/changePass/:email", changePass);

export default router;