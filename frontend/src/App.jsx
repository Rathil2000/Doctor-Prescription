import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/login/Login";
import Register from "./components/register/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./components/home/Home";
import Nurses from "./components/nurses/Nurses";
import Doctors from "./components/doctors/doctors";
import IndoorPatients from "./components/indoor/IndoorPatients";
import OutdoorPatients from "./components/indoor/OutdoorPatients";

// ✅ Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      {/* 🔥 GLOBAL TOAST CONTAINER */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        pauseOnHover
        closeOnClick
        draggable
      />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard layout */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="nurses" element={<Nurses />} />
          <Route path="indoor" element={<IndoorPatients />} />
          <Route path="outdoor" element={<OutdoorPatients />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
