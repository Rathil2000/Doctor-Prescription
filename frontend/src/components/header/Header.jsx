import React from "react";
import "./Header.css";
import logoutIcon from "../../assets/logout.png";
import { useNavigate } from "react-router-dom";
import {toast} from "react-toastify";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    toast.success("Logout successfully.",{className:"toast-success"});
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="header">
      <button className="logout-btn" onClick={handleLogout}>
        <img src={logoutIcon} alt="logout" />
      </button>
    </div>
  );
};

export default Header;
