import React from "react";
import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/header/Header";
import { Outlet } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="right-wrapper">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
