import React, { useEffect, useState } from "react";
import "./Nurses.css";
import AddNursePopup from "./AddNursePopup";
import iconNurse from "../../assets/nurse.png";
import {toast} from "react-toastify";

const Nurses = () => {
  const [nurses, setNurses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editNurse, setEditNurse] = useState(null); // ⭐ store nurse object

  // FETCH NURSES
  const fetchNurses = async () => {
    const response = await fetch("http://localhost:3000/getNurses");
    const data = await response.json();
    setNurses(data);
  };

  useEffect(() => {
    fetchNurses();
  }, []);

  // ⭐ FETCH NURSE BY ID (EDIT)
  const handleEdit = async (id) => {
    const res = await fetch(`http://localhost:3000/getNurseById/${id}`);
    const data = await res.json();

    setEditNurse(data); // store full nurse object
    setShowForm(true);
  };

  // ⭐ TOGGLE PRESENT / ABSENT
  const toggleStatus = async (id) => {
    const updated = nurses.map((n) =>
      n.id === id ? { ...n, present: !n.present } : n
    );
    setNurses(updated);

    const res = await fetch(`http://localhost:3000/updateNurseData/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        present: updated.find((n) => n.id === id).present,
      }),
    });
    console.log(res,"res")
    if(!res.ok) return new Error();

    toast.success("Nurse successfully updated!",{
      className:"toast-success"
    })

    fetchNurses();
  };

  return (
    <div className="nurse-container">
      <div className="nurses-wrapper">

        {/* ICON */}
        <div className="nurse-icon">
          <img src={iconNurse} alt="nurse" />
        </div>

        <div className="nurse-box">
          <div className="nurse-header">
            <h2>
              Available Nurses <span>{nurses.length}</span>
            </h2>

            <button
              className="add-btn"
              onClick={() => {
                setEditNurse(null); // ⭐ ADD MODE
                setShowForm(true);
              }}
            >
              + Add Nurse
            </button>
          </div>

          {/* POPUP */}
          {showForm && (
            <AddNursePopup
              close={() => setShowForm(false)}
              refresh={fetchNurses}
              nurse={editNurse} // ⭐ send nurse object
            />
          )}

          {/* TABLE */}
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Qualification</th>
                <th>Designation</th>
                <th>Floor</th>
                <th>Room</th>
                <th>Day Off</th>
                <th>Status (P/A)</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {nurses.map((nurse) => (
                <tr key={nurse.id}>
                  <td>{nurse.id}</td>
                  <td>{nurse.name}</td>
                  <td>{nurse.gender}</td>
                  <td>{nurse.qualification}</td>
                  <td>{nurse.designation}</td>
                  <td>{nurse.floor}</td>
                  <td>{nurse.room}</td>
                  <td>{nurse.dayOff}</td>

                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={nurse.present === 1 || nurse.present === true}
                        onChange={() => toggleStatus(nurse.id)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </td>

                  <td>
                    <button
                      className="nurse-edit-btn"
                      onClick={() => handleEdit(nurse.id)}
                    >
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

export default Nurses;
