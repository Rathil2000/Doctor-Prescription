import express from "express";
import { validateAdmin } from "../middlewares/adminMiddleware.js";
import {getAdmin, getAdmins, loginAdmin, registerAdmin} from "../controllers/adminController.js";
const adminRoutes = express.Router();

adminRoutes.post("/register",validateAdmin, registerAdmin);
adminRoutes.post("/login", loginAdmin);
adminRoutes.get("/getAdmin/:admin_id",getAdmin)
adminRoutes.get("/getAdmins",getAdmins)
export default adminRoutes;