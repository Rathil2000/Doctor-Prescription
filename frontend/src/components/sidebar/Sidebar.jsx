import React from "react";
import "./Sidebar.css";
import logo from "../../assets/logo.png";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <img src={logo} alt="logo" className="sidebar-logo" />

      <ul>
        <li>
          <NavLink to="/dashboard" end className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/doctors" className={({ isActive }) => isActive ? "active" : ""}>
            Doctors
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/nurses" className={({ isActive }) => isActive ? "active" : ""}>
            Nurses
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/indoor" className={({ isActive }) => isActive ? "active" : ""}>
            Indoor Patients
          </NavLink>
        </li>

        <li>
          <NavLink to="/dashboard/outdoor" className={({ isActive }) => isActive ? "active" : ""}>
            Outdoor Patients
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
