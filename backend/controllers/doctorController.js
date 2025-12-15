import {pool} from "../db/config.js";
import { createDoctor, getAllDoctors, getDoctorDataById, getSpecialitiesData, updateDoctorData } from "../models/doctorModel.js";


export const addDoctor = async (req,res) => {
    try{
        const {name, gender, qualification, specialty, designation, floor, room, dayOff, present} = req.body;

        const [rows] = await pool.query("SELECT * FROM doctors WHERE name = ? AND designation = ?",[name,designation]);
        if(rows.length > 0){
            return res.status(400).json({message:"doctor already exits!"});
        }
        const doctor_id = await createDoctor(req.body);
        res.status(201).json({message:"New Doctor created!"})

    }catch(err){
        throw err;
    }
} 

export const getDoctorById = async (req,res) => {
    try{
        const doctor_id = req.params.id;
        const getDoctorData = await getDoctorDataById(doctor_id);
        
        return res.status(200).json(getDoctorData) ;
    }catch(err){
        throw err;
    }
}

export const updateDoctor = async (req,res) => {
    try{
        const {name,gender, qualification, specialty,designation, floor,room,dayOff,present} = req.body;
        const doctor_id = req.params.id;
   
        const rows = await getDoctorDataById(doctor_id);

        const updatePayload = {
            doctor_id,
            name: name || rows.name,
            gender: gender || rows.gender,
            qualification: qualification || rows.qualification,
            specialities_id: specialty || rows.specialities_id,
            designation: designation || rows.designation,
            floor: floor || rows.floor,
            room: room || rows.room,
            dayOff: dayOff || rows.dayOff,
            present: present 
        }
     
        await updateDoctorData(updatePayload)
        return res.status(201).json({message:"Doctor updated Successfully..."})
    }catch(err){
        throw err;
    }
}
export const getDoctors = async (req,res)=> {
    try{
        const getDoctors = await getAllDoctors();
        const getSpecialities = await getSpecialitiesData();
        
        // Convert array into object for fast lookup
    const specialityMap = {};
    getSpecialities.forEach((sp) => {
      specialityMap[sp.id] = sp.name;
    });

    // Merge speciality name into doctor list
    const finalDoctors = getDoctors.map((doc) => {
      return {
        ...doc,
        specialty: specialityMap[doc.specialities_id] || "Not Assigned"
      };
    });
    
    return res.status(200).json(finalDoctors);
    
    }catch(err){
        throw err;
    }
}

export const getSpecialities = async (req,res) => {
    try{
        
        const results = await getSpecialitiesData();

        return res.status(200).json(results);

    }catch(err){
        throw err;
    }
}
// export const updateDoctorStatus = async (req, res)=> {
//     try{
//         const id = req.params.id;
//         const present = req.body.present;
//         const payload = {
//             present,
//             id
//         }

//         const updatedDoctor = await updateDoctor(payload);
//         if(updateDoctor.length > 0){
//             return res.status(200).json({message:"doctor status updated!"})
//         }
//     }catch(err){
//         throw err;
//     }
// }