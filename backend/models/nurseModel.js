import {pool} from "../db/config.js";

export const createNurse = async (doctorData) => {
    const [rows] = await pool.query("INSERT INTO nurses (name, gender, qualification, specialty, designation, floor, room, dayOff, present) VALUES (?,?,?,?,?,?,?,?,?)",[doctorData.name, doctorData.gender, doctorData.qualification, doctorData.specialty, doctorData.designation, doctorData.floor, doctorData.room, doctorData.dayOff, doctorData.present]);
    return rows[0];
}

export const getAllNurses = async () => {
    const [rows] = await pool.query("SELECT * FROM nurses");
    return rows;
}

export const getNurseDataById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM nurses WHERE id = ?",[id]);
    return rows[0];
}

export const updateNurseData = async (updateData) => {
    const [rows] = await pool.query("update nurses set name = ?, gender = ?, qualification = ?,specialty = ?, designation = ?, floor = ?, room = ?, dayOff = ?, present = ? WHERE id = ?",[updateData.name, updateData.gender, updateData.qualification, updateData.specialty, updateData.designation, updateData.floor, updateData.room, updateData.dayOff, updateData.present,updateData.nurse_id]);
    return rows.affectedRows;

}