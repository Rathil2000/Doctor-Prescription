import express from "express";
import { addNurse, getNurseById, getNurses, updateNurse } from "../controllers/nurseController.js";


const nurseRoutes = express.Router();

nurseRoutes.post("/addNurse",addNurse);
nurseRoutes.get("/getNurses", getNurses);
nurseRoutes.get("/getNurseById/:id",getNurseById);
nurseRoutes.put("/updateNurseData/:id",updateNurse)
export default nurseRoutes;