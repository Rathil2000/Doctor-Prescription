import {pool} from "../db/config.js";

export const createAdmin = async (adminData) => {
    const [result] = await pool.query(`INSERT INTO admins (fullname, email, password) VALUES (?,?,?)`,[adminData.fullname,adminData.email,adminData.password]);
    return result.insertId;
} 


export const getadminById = async (id)=>{
    const [rows] = await pool.query("SELECT * FROM admins WHERE admin_id = ?",[id])
    return rows[0];
}

export const getAllAdmins  = async () => {
    const [rows] = await pool.query("SELECT * FROM admins",[])
    return rows;
}
