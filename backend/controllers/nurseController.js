import {pool} from "../db/config.js";
import { createNurse, getAllNurses, getNurseDataById, updateNurseData } from "../models/nurseModel.js";


export const addNurse = async (req,res) => {
    try{
        const {name, gender, qualification, specialty, designation, floor, room, dayOff, present} = req.body;

        const [rows] = await pool.query("SELECT * FROM nurses WHERE name = ? AND designation = ?",[name,designation]);
        if(rows.length > 0){
            return res.status(400).json({message:"nurse already exits!"});
        }
        const nurse_id = await createNurse(req.body);
        res.status(201).json({message:"New Nurse created!"})

    }catch(err){
        throw err;
    }
} 


export const getNurses = async (req,res)=> {
    try{
        const getNurses = await getAllNurses();
        return res.status(200).json(getNurses)
    }catch(err){
        throw err;
    }
}

export const getNurseById = async (req,res) => {
    try{
        const nurse_id = req.params.id;
        const getNurseData = await getNurseDataById(nurse_id)
    
        return res.status(200).json(getNurseData);
    }catch(err){
        throw err;
    }
}

export const updateNurse = async (req, res)=> {
    try{
       const {name,gender, qualification, specialty,designation, floor,room,dayOff,present} = req.body;
        const nurse_id = req.params.id;
   
        const rows = await getNurseDataById(nurse_id);

        const updatePayload = {
            nurse_id,
            name: name || rows.name,
            gender: gender || rows.gender,
            qualification: qualification || rows.qualification,
            specialty: specialty || rows.specialty,
            designation: designation || rows.designation,
            floor: floor || rows.floor,
            room: room || rows.room,
            dayOff: dayOff || rows.dayOff,
            present: present 
        }
        await updateNurseData(updatePayload)
        
        return res.status(201).json({message:"Doctor updated Successfully..."})
    }catch(err){
        throw err;
    }
}