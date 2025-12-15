// src/components/register/Register.jsx
import React, { useState } from "react";
import "./Register.css";
import doctorImg from "../../assets/login-illustration.png";
import {toast} from "react-toastify";
const Register = () => {

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: ""
  });
  const handleChange = (e) => {
    setFormData({...formData,[e.target.name]: e.target.value})
  }


  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!formData.fullname || !formData.email || !formData.password){
      toast.warning("All fields are required!",{
        className:"toast-warning"
      });
      return
    }

    const urlencoded = new URLSearchParams();
    urlencoded.append("fullname",formData.fullname);
    urlencoded.append("email",formData.email);
    urlencoded.append("password",formData.password);
   
    try{
      const response = await fetch("http://localhost:3000/register",{
        method:"POST",
        headers:{
          "Content-type": "application/x-www-form-urlencoded"
        },
        body: urlencoded.toString(),
      })

      const result = await response.json();
      if(response.ok){
        toast.success("🎉 Registered Successfully!",{
          className:"toast-success",
      })

      setFormData({
        fullname: "",
        email: "",
        password: ""
      })
      }else{
        toast.error(result.message || "Registration failed!", {
          className: "toast-error"
        })
      }
    }catch(err){
       toast.error("❌ Server error. Try again later.", {
        className: "toast-error",
      });
      console.error(err);
    }
  }

  return (
    <div className="register-container">

      {/* LEFT SIDE */}
      <div className="register-left">
        <div className="register-logo">Create Account</div>
        <form onSubmit = {handleSubmit}>
          <input
            name="fullname"
            type="text"
            className="register-input"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            className="register-input"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            className="register-input"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />


        <button className="register-btn">Register</button>
        </form>
        <a className="register-login-link" href="/">
          Already have an account?
        </a>
      </div>

      {/* RIGHT SIDE */}
      <div className="register-right">
        <img src={doctorImg} alt="Doctors" className="register-image" />
      </div>
    </div>
  );
};

export default Register;
