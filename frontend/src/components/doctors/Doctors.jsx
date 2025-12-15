import React, { useEffect, useState } from "react";
import "./Doctors.css";
import AddDoctorPopup from "./AddDoctorPopup";
import iconDoctor from "../../assets/stethoscope.png";
import {toast} from "react-toastify"
const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editDoctor, setEditDoctor] = useState(null); // ⭐ store doctor being edited

  // Fetch doctor list
  const fetchDoctors = async () => {
    const response = await fetch("http://localhost:3000/getDoctors");
    const data = await response.json();
    setDoctors(data);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ⭐ Fetch doctor by ID for editing
  const handleEdit = async (id) => {
    const res = await fetch(`http://localhost:3000/getDoctorById/${id}`);
   
    const data = await res.json();

    setEditDoctor(data);  // save fetched doctor data
    setShowForm(true);    // open popup
  };

  // Toggle Present/Absent
  const toggleStatus = async (id) => {
    const updated = doctors.map((doc) =>
      doc.id === id ? { ...doc, present: !doc.present } : doc
    );
    setDoctors(updated);
    try{
      
      const res = await fetch(`http://localhost:3000/updateDoctor/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          present: updated.find((doc) => doc.id === id).present,
        }),
      });
      if(!res.ok) return new Error();
      
      toast.success("Doctor successfully updated.",{
        className:"toast-success"
      })
    }catch(err){
      toast.error("❌ Operation failed. Try again!",{
        className:"toast-error"
      })
    }

    fetchDoctors();
  };

  return (
    <div className="doctor-container">
      <div className="doctors-wrapper">

        {/* Floating Icon */}
        <div className="doctor-icon">
          <img src={iconDoctor} alt="doctor" />
        </div>

        <div className="doctor-box">
          <div className="doctor-header">
            <h2>
              Available Doctors <span>{doctors.length}</span>
            </h2>

            <button
              className="add-btn"
              onClick={() => {
                setEditDoctor(null); // ⭐ Add Mode
                setShowForm(true);
              }}
            >
              + Add Doctor
            </button>
          </div>

          {/* Popup */}
          {showForm && (
            <AddDoctorPopup
              close={() => setShowForm(false)}
              refresh={fetchDoctors}
              doctor={editDoctor} // ⭐ send doctor for edit
            />
          )}

          {/* Table */}
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Qualification</th>
                <th>Specialty</th>
                <th>Designation</th>
                <th>Floor</th>
                <th>Room</th>
                <th>Day Off</th>
                <th>Status (P/A)</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.id}</td>
                  <td>{doc.name}</td>
                  <td>{doc.gender}</td>
                  <td>{doc.qualification}</td>
                  <td>{doc.specialty}</td>
                  <td>{doc.designation}</td>
                  <td>{doc.floor}</td>
                  <td>{doc.room}</td>
                  <td>{doc.dayOff}</td>

                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={doc.present === 1 || doc.present === true}
                        onChange={() => toggleStatus(doc.id)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </td>

                  {/* ⭐ Edit Button */}
                  <td>
                  <button className="doctor-edit-btn" onClick={() => handleEdit(doc.id)}>
                    ✏️ Edit
                  </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
};

export default Doctors;
