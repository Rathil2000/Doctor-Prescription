import {pool} from "../db/config.js";

export const createDoctor = async (doctorData) => {
    const [rows] = await pool.query("INSERT INTO doctors (name, gender, qualification, specialities_id, designation, floor, room, dayOff, present) VALUES (?,?,?,?,?,?,?,?,?)",[doctorData.name, doctorData.gender, doctorData.qualification, doctorData.specialty, doctorData.designation, doctorData.floor, doctorData.room, doctorData.dayOff, doctorData.present]);
    return rows[0];
}

export const getDoctorDataById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM doctors WHERE id = ?",[id]);
    return rows[0];
}

export const getAllDoctors = async () => {
    const [rows] = await pool.query("SELECT * FROM doctors");
    return rows;
}

export const updateDoctorData = async (updateDoctorPayload) => {
    const [rows] = await pool.query("Update doctors set name = ?, gender = ?, qualification = ?, specialities_id = ?, designation = ?, floor = ?, room = ?, dayOff = ?, present = ? WHERE id = ?",[updateDoctorPayload.name,updateDoctorPayload.gender,updateDoctorPayload.qualification,updateDoctorPayload.specialities_id,updateDoctorPayload.designation,updateDoctorPayload.floor,updateDoctorPayload.room,updateDoctorPayload.dayOff,updateDoctorPayload.present,updateDoctorPayload.doctor_id]);
    return rows.affectedRows;
}
export const getSpecialitiesData = async () => {
    const [rows] = await pool.query("SELECT * FROM specialities");
    return rows;
}

// export const updateDoctorStatus = async (updateData) => {
//     const [rows] = await pool.query("update doctors set present = ? WHERE id = ?",[updateData.present,updateData.id]);
//     return rows.insertId;
// }