import React, { useEffect, useState } from "react";
import "./OutdoorPatients.css";
import iconPatient from "../../assets/patient.png";
import AddOutdoorPatientPopup from "./AddOutdoorPatient";
import {toast} from "react-toastify";
const OutdoorPatients = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

   const fetchPatients = async () => {
    try {
      const response = await fetch("http://localhost:3000/getOutdoorPatients");
      const data = await response.json();
      setPatients(data);
    } catch (err) {
      toast.error("❌ Failed to load outdoor patients", {
        className: "toast-error",
      });
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // FILTERING
  const filtered = patients.filter((p) =>
    p.mobile_number.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const indexOfLast = currentPage * perPage;
  const indexOfFirst = indexOfLast - perPage;
  const currentData = filtered.slice(indexOfFirst, indexOfLast);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search, patients]);

  // 🟦 EDIT HANDLER
  const handleEdit = (patient) => {
    setSelectedPatient(patient);
    setShowForm(true);
  };

  // 🟥 DELETE HANDLER
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) {
      toast.warning("🚫Delete cancelled", {
        className: "toast-warning",
      });
      return;
    }
    const response = await fetch(`http://localhost:3000/deleteOutdoorPatient/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (data.success) {
      toast.success("🗑️ Outdoor patient deleted successfully!",{className:"toast-success"})
      fetchPatients();
    } else {
      toast.error("❌ Failed to delete outdoor patient",{className:"toast-error"});
    }
  };

  return (
    <div className="outdoor-container">
      <div className="outdoor-wrapper">

        {/* ICON */}
        <div className="patient-icon">
          <img src={iconPatient} alt="patient" />
        </div>

        {/* HEADER */}
        <div className="outdoor-header">
          <h2>
            Available Outdoor Patients <span>{patients.length}</span>
          </h2>

          <div className="right-controls">
            <input
              type="text"
              placeholder="Search Patient..."
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => {
                setSelectedPatient(null);
                setShowForm(true);
              }}
            >
              + Add Patient
            </button>
          </div>
        </div>

        {/* POPUP */}
        {showForm && (
          <AddOutdoorPatientPopup
            close={() => {
              setShowForm(false);
              setSelectedPatient(null);
            }}
            refresh={fetchPatients}
            patient={selectedPatient}
          />
        )}

        {/* GRID */}
        <div className="patients-grid">
          {currentData.length === 0 ? (
            <div className="no-patients">No Outdoor Patients Found 😐</div>
          ) : (
            currentData.map((p) => (
              <div className="patient-card" key={p.id}>
                <div className="top-row">
                  <img
                    src={`http://localhost:3000/uploads/${p.profile_picture}`}
                    alt="profile"
                    className="profile-img"
                  />
                  <span className="time-badge">{p.time}</span>
                </div>

                <div className="name">{p.name}</div>
                <div className="disease">{p.disease}</div>
                <div className="mobile">📞 {p.mobile_number}</div>

                <div className="visited-section">
                  <span>Visited: {p.visited_count}</span>
                  {p.visited_count === 0 && <span className="new-badge">New</span>}
                </div>

                {/* ACTION BUTTONS */}
                <div className="action-buttons">
                  <button className="edit-outdooPatient-btn" onClick={() => handleEdit(p)}>
                    Edit
                  </button>
                  <button className="delete-outdoorPatient-btn" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        {filtered.length > perPage && (
          <div className="pagination">
            <button onClick={prevPage} disabled={currentPage === 1}>
              ◀ Prev
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button onClick={nextPage} disabled={currentPage === totalPages}>
              Next ▶
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutdoorPatients;
