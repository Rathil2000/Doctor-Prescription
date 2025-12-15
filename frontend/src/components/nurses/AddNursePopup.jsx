import React, { useState, useEffect } from "react";
import "./AddNursePopup.css";
import { toast } from "react-toastify";

const AddNursePopup = ({ close, refresh, nurse }) => {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    qualification: "",
    specialty: "",
    designation: "",
    floor: "",
    room: "",
    dayOff: "",
    present: true,
  });

  // ⭐ PREFILL FORM (EDIT MODE)
  useEffect(() => {
    if (nurse) {
      setFormData({
        name: nurse.name || "",
        gender: nurse.gender || "",
        qualification: nurse.qualification || "",
        specialty: nurse.specialty || "",
        designation: nurse.designation || "",
        floor: nurse.floor || "",
        room: nurse.room || "",
        dayOff: nurse.dayOff || "",
        present: nurse.present,
      });
    }
  }, [nurse]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ⭐ ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      toast.warning("Nurse name is required!", {
        className: "toast-warning",
      });
      return;
    }

    try {
      if (nurse) {
        // ✅ UPDATE
        const res = await fetch(
          `http://localhost:3000/updateNurseData/${nurse.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );

        if (!res.ok) throw new Error();

        toast.success("✅ Nurse updated successfully!", {
          className: "toast-success",
        });
      } else {
        // ✅ ADD
        const res = await fetch("http://localhost:3000/addNurse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) throw new Error();

        toast.success("🎉 Nurse added successfully!", {
          className: "toast-success",
        });
      }

      refresh();
      close();
    } catch (err) {
      toast.error("❌ Operation failed. Try again!", {
        className: "toast-error",
      });
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>{nurse ? "Edit Nurse" : "Add Nurse"}</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" value={formData.name} placeholder="Name" onChange={handleChange} />
          <input name="gender" value={formData.gender} placeholder="Gender" onChange={handleChange} />
          <input name="qualification" value={formData.qualification} placeholder="Qualification" onChange={handleChange} />
          <input name="specialty" value={formData.specialty} placeholder="Specialty" onChange={handleChange} />
          <input name="designation" value={formData.designation} placeholder="Designation" onChange={handleChange} />
          <input name="floor" value={formData.floor} placeholder="Floor" onChange={handleChange} />
          <input name="room" value={formData.room} placeholder="Room" onChange={handleChange} />
          <input name="dayOff" value={formData.dayOff} placeholder="Day Off" onChange={handleChange} />

          <button type="submit">{nurse ? "Update" : "Add"}</button>
          <button type="button" className="cancel" onClick={close}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNursePopup;
