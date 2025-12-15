import React, { useState, useEffect } from "react";
import "./AddDoctorPopup.css";
import { toast } from "react-toastify";

const AddDoctorPopup = ({ close, refresh, doctor }) => {
  const [specialities, setSpecialities] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    qualification: "",
    specialty: "",
    designation: "",
    floor: "",
    room: "",
    dayOff: "",
    present: true
  });

  // Fetch specialties
  useEffect(() => {
    const fetchSpecialities = async () => {
    try{
        const res = await fetch("http://localhost:3000/getSpecialities");
        const data = await res.json();
        setSpecialities(data);
      }catch(err){
          toast.error("Failed to load specialist",{
            className:"toast-error"
          })
      }
    };
    fetchSpecialities();
  }, []);

  // ⭐ Prefill form when editing
  useEffect(() => {
    if (doctor) {
      setFormData({
        name: doctor.name,
        gender: doctor.gender,
        qualification: doctor.qualification,
        specialty: doctor.specialities_id,
        designation: doctor.designation,
        floor: doctor.floor,
        room: doctor.room,
        dayOff: doctor.dayOff,
        present: doctor.present
      });
    }
  }, [doctor]);

  // Input handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
     // 🔒 Basic validation
    if (!formData.name || !formData.specialty) {
      toast.warning("Name and Specialty are required!", {
        className: "toast-warning",
      });
      return;
    }

    try{
      
      if (doctor) {
      // ⭐ Update Mode
      const res = await fetch(`http://localhost:3000/updateDoctor/${doctor.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if(!res.ok) throw new Error();

      toast.success("Doctor successfully updated.",{
        className:"toast-success"
      })
    } else {
      // ⭐ Add Mode
      const res = await fetch("http://localhost:3000/add-doctor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if(!res.ok) throw new Error();
      
      toast.success("🎉Doctor added successfully!",{
        className:"tost-success",
      })
    }
  }catch(error){
      console.error("something went wrong",error);
      toast.error("❌ Operation failed. Try again!",{
        className:"toast-error"
      })
  }

    refresh();
    close();
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>{doctor ? "Edit Doctor" : "Add Doctor"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={formData.name}
            placeholder="Name"
            onChange={handleChange}
            required
          />

          <input
            name="gender"
            value={formData.gender}
            placeholder="Gender"
            onChange={handleChange}
          />

          <input
            name="qualification"
            value={formData.qualification}
            placeholder="Qualification"
            onChange={handleChange}
          />

          <select
            name="specialty"
            value={formData.specialty}
            onChange={handleChange}
          >
            <option value="">Select Specialty</option>
            {specialities.map((sp) => (
              <option key={sp.id} value={sp.id}>
                {sp.name}
              </option>
            ))}
          </select>

          <input
            name="designation"
            value={formData.designation}
            placeholder="Designation"
            onChange={handleChange}
          />

          <input
            name="floor"
            value={formData.floor}
            placeholder="Floor"
            onChange={handleChange}
          />

          <input
            name="room"
            value={formData.room}
            placeholder="Room"
            onChange={handleChange}
          />

          <input
            name="dayOff"
            value={formData.dayOff}
            placeholder="Day Off"
            onChange={handleChange}
          />

          <button type="submit">{doctor ? "Update" : "Add"}</button>
          <button type="button" className="cancel" onClick={close}>
            Cancel
          </button>
        </form>

      </div>
    </div>
  );
};

export default AddDoctorPopup;
