import express from "express";
import { addIndoorPatient, addOutdoorPatient, deleteIndoorPatient, deleteOutdoorPatient, getDiseases, getIndoorPatients, getOutdoorPatients, getPatientById, updateIndoorPatient, updateOutdoorPatient } from "../controllers/patientController.js";
import upload from "../middlewares/uploadMiddleware.js";
const patientsRoutes = express.Router();

patientsRoutes.get("/getPatientById/:id",getPatientById);
patientsRoutes.get("/getIndoorPatients",getIndoorPatients);
patientsRoutes.post("/addIndoorPatient",upload.single("profile_picture"),addIndoorPatient);
patientsRoutes.get("/getOutdoorPatients",getOutdoorPatients);
patientsRoutes.post("/addOutdoorPatient",upload.single("profile_picture"),addOutdoorPatient);
patientsRoutes.put("/updateIndoorPatient/:id",upload.single("profile_picture"),updateIndoorPatient);
patientsRoutes.delete("/deleteIndoorPatient/:id",deleteIndoorPatient);
patientsRoutes.put("/updateOutdoorPatient/:id",upload.single("profile_picture"),updateOutdoorPatient);
patientsRoutes.delete("/deleteOutdoorPatient/:id",deleteOutdoorPatient);
patientsRoutes.get("/diseases",getDiseases);

export default patientsRoutes;