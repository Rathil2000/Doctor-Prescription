import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import adminRoutes from "./routes/adminRoute.js";
import cors from "cors";
import doctorRoutes from "./routes/doctorRoute.js";
import nurseRoutes from "./routes/nuresRoute.js";
import patientsRoutes from "./routes/patientsRoute.js";
import path from "path";
const app = express();
dotenv.config();
app.use(cors({
    origin: "http://localhost:5173"
}))

app.use("/uploads",express.static(path.join(process.cwd(),"uploads")))
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));


app.use("/",adminRoutes);
app.use("/",doctorRoutes);
app.use("/",nurseRoutes);
app.use("/",patientsRoutes);
const port = process.env.PORT
app.listen(port,(err)=> {
    if(!err){
        console.log(`server is running on port: ${port}`)
    }else{
        console.error(err.message);
    }
})