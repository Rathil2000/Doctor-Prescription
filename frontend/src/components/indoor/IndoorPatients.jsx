import React, { useEffect, useState } from "react";
import "./IndoorPatients.css";
import iconPatient from "../../assets/patient.png";
import AddIndoorPatientPopup from "./AddIndoorPatientPopup";
import {toast} from "react-toastify";

const IndoorPatients = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  const fetchPatients = async () => {
    try{

      const response = await fetch("http://localhost:3000/getIndoorPatients");
      const data = await response.json();
      setPatients(data);
    }catch(err){
        toast.error("❌ Failed to load patients", {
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

  // EDIT HANDLER
  const handleEdit = (patient) => {
    setSelectedPatient(patient);
    setShowForm(true);
  };

  // DELETE HANDLER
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
    try{

      const response = await fetch(`http://localhost:3000/deleteIndoorPatient/${id}`, {
        method: "DELETE",
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success("🗑️Patient deleted successfully!",{className:"toast-success"})
        await fetchPatients();
      } else {
        throw new Error();
      }
    }catch(err){
      toast.error("❌ Failed to delete patient", {
        className: "toast-error",
      });
    }
  };

  return (
    <div className="indoor-container">
      <div className="indoor-wrapper">

        {/* ICON */}
        <div className="patient-icon">
          <img src={iconPatient} alt="patient" />
        </div>

        {/* HEADER */}
        <div className="indoor-header">
          <h2>
            Available indoor Patients <span>{patients.length}</span>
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
          <AddIndoorPatientPopup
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
            <div className="no-patients">No indoor Patients Found 😐</div>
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

                <div className="action-buttons">
                  <button className="edit-indoorPatient-btn" onClick={() => handleEdit(p)}>
                    Edit
                  </button>
                  <button className="delete-indoorPatient-btn" onClick={() => handleDelete(p.id)}>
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

export default IndoorPatients;
