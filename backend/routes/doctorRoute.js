import express from "express";
import { addDoctor, getDoctorById, getDoctors, getSpecialities, updateDoctor } from "../controllers/doctorController.js";



const doctorRoutes = express.Router();

doctorRoutes.post("/add-doctor",addDoctor);
doctorRoutes.get("/getDoctorById/:id",getDoctorById);
doctorRoutes.put("/updateDoctor/:id",updateDoctor)
doctorRoutes.get("/getDoctors", getDoctors);
doctorRoutes.get("/getSpecialities",getSpecialities);
// doctorRoutes.put("/updateDoctorStatus/:id",updateDoctorStatus);
// doctorRoutes.get("/get")
export default doctorRoutes;