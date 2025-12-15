import {pool} from "../db/config.js";


export const getPatientDataById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM patients WHERE id = ?",[id])
    return rows[0];
}
export const getIndoorPatientsData=async ()=> {
    const [rows] = await pool.query("SELECT * FROM patients Where patient_type = 'indoor'",[]);
    return rows;
}
export const getOutdoorPatientsData=async ()=> {
    const [rows] = await pool.query("SELECT * FROM patients Where patient_type = 'outdoor'",[]);
    return rows;
}

export const addIndoorPatientData = async (patientPayload) => {
    const [rows] = await pool.query("INSERT INTO patients (name, diseases_id, visited_count, mobile_number,time_slot,profile_picture,patient_type) VALUES (?,?,?,?,?,?,?)",[patientPayload.name,patientPayload.diseases_id,patientPayload.visited,patientPayload.mobile,patientPayload.time_slot,patientPayload.profile_picture,patientPayload.patient_type]);
    return rows.insertId;
}

export const addOutdoorPatientData = async (patientPayload) => {
    const [rows] = await pool.query("INSERT INTO patients (name, diseases_id, visited_count, mobile_number,time_slot,profile_picture,patient_type) VALUES (?,?,?,?,?,?,?)",[patientPayload.name,patientPayload.diseases_id,patientPayload.visited,patientPayload.mobile,patientPayload.time_slot,patientPayload.profile_picture,patientPayload.patient_type]);
    return rows.insertId;
}

export const updateIndoorPatientData = async (updatePatientPayload) => {
    const [rows] = await pool.query("UPDATE patients SET name = ? ,diseases_id = ?, visited_count = ?, mobile_number = ?, time_slot= ?, profile_picture = ?  WHERE id = ? AND patient_type = 'indoor'",[updatePatientPayload.name,updatePatientPayload.diseases_id,updatePatientPayload.visited_count,updatePatientPayload.mobile_number,updatePatientPayload.time_slot,updatePatientPayload.profile_picture,updatePatientPayload.id]);
    return rows.affectedRows;
}

export const deleteIndoorPatientData = async (id) => {
    const [rows] = await pool.query("DELETE FROM patients WHERE id = ?",[id]);
    return rows.affectedRows;
}
export const deleteOutdoorPatientData = async (id) => {
    const [rows] = await pool.query("DELETE FROM patients WHERE id = ?",[id]);
    return rows.affectedRows;
}

export const updateOutdoorPatientData = async (updatePatientPayload) => {
    const [rows] = await pool.query("UPDATE patients SET name = ? ,diseases_id = ?, visited_count = ?, mobile_number = ?, time_slot= ?, profile_picture = ?  WHERE id = ? AND patient_type = 'outdoor'",[updatePatientPayload.name,updatePatientPayload.diseases_id,updatePatientPayload.visited_count,updatePatientPayload.mobile_number,updatePatientPayload.time_slot,updatePatientPayload.profile_picture,updatePatientPayload.id]);
    return rows.affectedRows;
}

export const getDiseasesData = async () => {
    const [rows] = await pool.query("SELECT * FROM diseases",[]);
    return rows;
}