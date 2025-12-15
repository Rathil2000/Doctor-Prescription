import {createAdmin, getadminById, getAllAdmins} from "../models/adminModel.js";
import {pool} from "../db/config.js";
import jwt from "jsonwebtoken";

export const registerAdmin = async(req,res) => {
    try{
        const {fullname,email,password} = req.body;
        const [rows] = await pool.query("SELECT * FROM admins WHERE email = ?",[email]);
        if(rows.length > 0){
            return res.status(400).json({message:"Admin already exits!"});
        }
        const admin_id = await createAdmin(req.body);
        res.status(201).json({message:"New Admin created!."})
    }catch(err){
        throw err;
    }
}

export const loginAdmin = async (req, res) => {
  const { adminname, password } = req.body;

  try {
    const [rows] = await pool.query("SELECT * FROM admins WHERE fullname = ?", [adminname]);
    const admin = rows[0];

    if (!admin) return res.status(404).json({ message: "Admin not found" });
    let validPassword = false;
    if(password==admin.password){
        validPassword= true;
    }
    if (!validPassword) return res.status(401).json({ message: "Invalid credentials" });
     const payload = {
        email: admin.email,
        admin_id: admin.admin_id  // same level as email
    };
    // Create JWT
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });
    
    // Set cookie (httpOnly for security)
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set true if using HTTPS
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour
    });
    
    res.json({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};


export const getAdmin = async (req, res)=>{
    try{
        const admin = await getadminById(req.params.admin_id);
        if(!admin){
            return res.status(400).json({error: "admin not found!."})
        }
        res.json(admin);
    }catch(err){
        throw err;
    }
}

export const getAdmins = async (req, res)=> {
    try{
        const admins = await getAllAdmins();
        if(!admins){
            return res.status(400).json({error: "admins not exits!"})
        }
        
        res.json(admins);
    }catch(err){    
        throw err;
    }
}