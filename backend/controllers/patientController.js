import {pool} from "../db/config.js";
import formatReadableTime, { convertToDateTime } from "../helperFunctions/timeFormat.js";
import { addIndoorPatientData, addOutdoorPatientData, deleteIndoorPatientData, deleteOutdoorPatientData, getDiseasesData, getIndoorPatientsData, getOutdoorPatientsData, getPatientDataById, updateIndoorPatientData, updateOutdoorPatientData} from "../models/patientModel.js";

export const getPatientById = async (req,res)=> {
    try{
        const patient_id = req.params.id;
        const getPatient = await getPatientDataById(patient_id);
        return res.status(200).json(getPatient);
    }catch(err){
        throw err;
    }
}

export const getIndoorPatients =  async (req,res)=> {
    try{
        let results = await getIndoorPatientsData();

        if(results.length>0){
            const [patientDisease] = await pool.query("SELECT name FROM diseases WHERE id = ?",[results[0].diseases_id]);
            results.forEach((row)=> {
                row.disease = patientDisease[0].name
                row.time = formatReadableTime(row.time_slot)
            })
            results.sort((a,b)=> a.time.localeCompare(b.time));

        }

        return res.status(200).json(results);
        
    }catch(err){
        throw err;
    }
}
export const getOutdoorPatients =  async (req,res)=> {
    try{
        let results = await getOutdoorPatientsData();
        if(results.length>0){
            const [patientDisease] = await pool.query("SELECT name FROM diseases WHERE id = ?",[results[0].diseases_id]);

            results.forEach((row)=> {
                row.disease = patientDisease[0].name
                row.time = formatReadableTime(row.time_slot)
            })
            results.sort((a,b)=> a.time.localeCompare(b.time));
        }
        return res.status(200).json(results);
    }catch(err){
        throw err;
    }
}

export const getDiseases = async (req,res)=> {
    try{
        const results = await getDiseasesData();
        return res.status(200).json(results);
    }catch(err){
        throw err;
    }
}

export const addIndoorPatient = async (req,res) => {
    try{
        const {name,diseases_id,visited,mobile,time} = req.body;

        let profile_picture = req.file.filename;
        const payload = {
            name,diseases_id,visited,mobile,time,profile_picture,
            patient_type : 'indoor'
        }
       
        const patientData = await addIndoorPatientData(payload)
        return res.status(201).json({message:"Patient added successfully..",patient_id:patientData.insertId})
    }catch(err){
        throw err;
    }
}
export const addOutdoorPatient = async (req,res) => {
    try{
        const {name,diseases_id,visited,mobile,time} = req.body;

        let profile_picture = req.file.filename;
        const payload = {
            name,diseases_id,visited,mobile,time,profile_picture,
            patient_type : 'outdoor'
        }
       
        const patientData = await addOutdoorPatientData(payload)
        return res.status(201).json({message:"Patient added successfully..",patient_id:patientData.insertId})
    }catch(err){
        throw err;
    }
}

export const updateIndoorPatient = async (req,res)=> {
    try{
        const {name,diseases_id,visited,mobile,time} = req.body;
        const time_slot = convertToDateTime(time);
        const patient_id = req.params.id;
        const rows = await getPatientDataById(patient_id);
        let updatePayload = {
            id:patient_id,
            name : name || rows.name,
            diseases_id: diseases_id || rows.diseases_id,
            visited_count: visited || rows.visited_count,
            mobile_number: mobile || rows.mobile_number,
            time_slot: time_slot || rows.time_slot,
            profile_picture: req.file?.filename || rows.profile_picture
        }
        
        await updateIndoorPatientData(updatePayload);
        return res.status(201).json({success:"Indoor patient updated successfully..."})
    }catch(err){
        throw err;
    }
}

export const deleteIndoorPatient = async (req,res)=> {
    try{
        const patientId = req.params.id;
        const deletePatient = await deleteIndoorPatientData(patientId);
        
        return res.status(200).json({success:true,message:"Patient deleted successfully..."})
    }catch(err){
        throw err;
    }
}

export const updateOutdoorPatient = async (req,res)=> {
    try{
        const {name,diseases_id,visited,mobile,time} = req.body;
        const time_slot = convertToDateTime(time);
        const patient_id = req.params.id;
        const rows = await getPatientDataById(patient_id);
        let updatePayload = {
            id:patient_id,
            name : name || rows.name,
            diseases_id: diseases_id || rows.diseases_id,
            visited_count: visited || rows.visited_count,
            mobile_number: mobile || rows.mobile_number,
            time_slot: time_slot || rows.time_slot,
            profile_picture: req.file?.filename || rows.profile_picture
        }
        
        await updateOutdoorPatientData(updatePayload);
        return res.status(201).json({success:"Outdoor patient updated successfully..."})
    }catch(err){
        throw err;
    }
}
export const deleteOutdoorPatient = async (req,res)=> {
    try{

        const patientId = req.params.id;
        const deletePatient = await deleteOutdoorPatientData(patientId);

        return res.status(200).json({success:true,message:"Patient deleted successfully..."})

    }catch(err){
        throw err;
    }
}