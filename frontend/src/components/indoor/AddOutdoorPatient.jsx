import React, { useState, useEffect } from "react";
import "./AddOutdoorPatient.css";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { MobileTimePicker } from "@mui/x-date-pickers/MobileTimePicker";
import dayjs from "dayjs";
import {toast} from "react-toastify";
const AddOutdoorPatientPopup = ({ close, refresh, patient }) => {
  const [diseases, setDiseases] = useState([]);

  // FORM DATA STATE
  const [formData, setFormData] = useState({
    name: "",
    diseases_id: "",
    visited: 0,
    mobile: "",
    time: dayjs(),
    profile_picture: null,
  });

  // FETCH DISEASE LIST
  const fetchDiseases = async () => {
    const res = await fetch("http://localhost:3000/diseases");
    const data = await res.json();
    setDiseases(data);
  };

  useEffect(() => {
    fetchDiseases();
  }, []);

  // -----------------------------
  // ⭐ PREFILL DATA WHEN EDITING
  // -----------------------------
  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.name || "",
        diseases_id: patient.diseases_id || "",
        visited: patient.visited_count || 0,
        mobile: patient.mobile_number || "",
        time: dayjs(patient.time, "hh:mm A") || dayjs(),
        profile_picture: null, // Don't auto-load file input
      });
    }
  }, [patient]);

  // -----------------------------
  // HANDLE SUBMIT (ADD + UPDATE)
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.mobile.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits",{className:"toast-error"});
      return;
    }

    // BUILD FORM DATA
    const form = new FormData();
    form.append("name", formData.name);
    form.append("diseases_id", formData.diseases_id);
    form.append("visited", formData.visited);
    form.append("mobile", formData.mobile);
    form.append("time", formData.time.format("hh:mm A"));

    if (formData.profile_picture) {
      form.append("profile_picture", formData.profile_picture);
    }

    // --------------------------------
    // ⭐ UPDATE MODE
    // --------------------------------
    if (patient) {
      const response = await fetch(
        `http://localhost:3000/updateOutdoorPatient/${patient.id}`,
        {
          method: "PUT",
          body: form,
        }
      );

      const data = await response.json();
   
      if (data.success) {
        toast.success("Outdoor patient updated successfully.",{className:"toast-success"});
        refresh();
        close();
      } else {
        toast.error("Failed to update outdoor patient!",{className:"toast-error"});
      }

      return;
    }

    // --------------------------------
    // ⭐ ADD MODE
    // --------------------------------
    try{
      const res = await fetch("http://localhost:3000/addOutdoorPatient", {
        method: "POST",
        body: form,
      });
      if(!res.ok) return new Error();
      toast.success("Outdoor patient added successfully.",{className:"toast-success"});
    }catch(err){
      toast.error("Failed to add outdoor patient!",{className:"toast-error"});
    }

    refresh();
    close();
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>{patient ? "Edit Patient" : "Add Patient"}</h2>

        <form onSubmit={handleSubmit}>
          
          {/* NAME */}
          <input
            placeholder="Name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          {/* PROFILE PICTURE */}
          <div className="file-wrapper">
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  profile_picture: e.target.files[0],
                })
              }
            />
          </div>

          {/* SHOW OLD IMAGE WHEN EDITING */}
          {patient && patient.profile_picture && (
            <img
              src={`http://localhost:3000/uploads/${patient.profile_picture}`}
              alt="profile"
              className="edit-preview-img"
            />
          )}

          {/* DISEASE DROPDOWN */}
          <select
            required
            value={formData.diseases_id}
            onChange={(e) =>
              setFormData({ ...formData, diseases_id: e.target.value })
            }
          >
            <option value="">Select Disease</option>
            {diseases.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          {/* VISITED COUNT */}
          <input
            type="number"
            min="0"
            placeholder="Visited Count"
            value={formData.visited}
            onChange={(e) =>
              setFormData({ ...formData, visited: e.target.value })
            }
          />

          {/* MOBILE NUMBER */}
          <input
            placeholder="Mobile Number"
            maxLength="10"
            value={formData.mobile}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "");
              setFormData({ ...formData, mobile: val });
            }}
          />

          {/* TIME PICKER */}
          <div className="time-wrapper">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <MobileTimePicker
                label="Select Time"
                value={formData.time}
                onChange={(value) =>
                  setFormData({ ...formData, time: value })
                }
                format="hh:mm A"
              />
            </LocalizationProvider>
          </div>

          {/* BUTTONS */}
          <button type="submit">{patient ? "Update" : "Add"}</button>
          <button type="button" className="cancel" onClick={close}>
            Cancel
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddOutdoorPatientPopup;
