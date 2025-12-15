// src/components/login/Login.jsx
import React, { useState } from "react";
import "./Login.css";
import doctorImg from "../../assets/login-illustration.png";
import {useNavigate} from "react-router-dom";
import { toast } from "react-toastify";
const Login = () => {

   const navigate = useNavigate();

  const [formData, setFormData] = useState({
    adminname: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.adminname || !formData.password){
      toast.warning("All fields are required!",{
        className: "toast-warning"
      })
    }

    const urlencoded = new URLSearchParams();
    urlencoded.append("adminname", formData.adminname);
    urlencoded.append("password", formData.password);

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: urlencoded.toString(),
      });

      const result = await response.json();


      console.log("Login Response:", result);

      if (response.ok) {
        toast.success("login successfully.",{
          className:"toast-success"
        })
        navigate("/dashboard");
      } else {
        toast.error(result.message || "Login failed!",{
          className:"toast-error"
        })
      }

    } catch (err) {
      console.log("Login Error:", err);
      toast.error("❌ Server error. Try again later.", {
        className: "toast-error",
      });
    }
  };

  return (
    <div className="login-container">
   
      <div className="login-left">
        <div className="login-logo">Your Health Care</div>

        <form onSubmit={handleSubmit}>
          <input
            name="adminname"
            type="text"
            className="login-input"
            placeholder="AdminName"
            value={formData.adminname}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            className="login-input"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button className="login-btn" type="submit">Login</button>
        </form>

        <a className="login-register-link" href="/register">
          Create account?
        </a>
      </div>

      <div className="login-right">
        <img src={doctorImg} alt="Doctors" className="login-image" />
      </div>
    </div>
  );
};

export default Login;
