import React, {useEffect,useState} from "react";
import "./Home.css";
import logoutIcon from "../../assets/logout.png";
import {useNavigate} from "react-router-dom";
import iconDoctor from "../../assets/stethoscope.png";
import iconNurse from "../../assets/nurse.png";
import iconIndoor from "../../assets/patient.png";
import iconOutdoor from "../../assets/patient.png";
import iconMonitor from "../../assets/monitor.png";

const Home = () => {
  const navigate = useNavigate();
  const [doctorCount,setDoctorCount] = useState(0);
  const [nurseCount, setNurseCount] = useState(0);
  const [indoorPatientsCount,setIndoorPatientsCount] = useState(0);
  const [outdoorPatientsCount, setOutdoorPatientsCount] = useState(0);
   const fetchCounts = async () => {
    try {
      const resDoctors = await fetch("http://localhost:3000/getDoctors");
      const doctors = await resDoctors.json();
      setDoctorCount(doctors.length);

      const resNurses = await fetch("http://localhost:3000/getNurses");
      const nurses = await resNurses.json();
      setNurseCount(nurses.length);

      const resIndoorPatients = await fetch("http://localhost:3000/getIndoorPatients")
      const IndoorPatients = await resIndoorPatients.json();
      setIndoorPatientsCount(IndoorPatients.length);

      const resOutdoorPatients = await fetch("http://localhost:3000/getOutdoorPatients");
      const OutdoorPatients = await resOutdoorPatients.json();
      setOutdoorPatientsCount(OutdoorPatients.length);

    } catch (err) {
      console.log("Error fetching counts", err);
    }
  };
    
  const handleLogout = async () => {
      navigate("/");
  }

    useEffect(()=>{
      fetchCounts();
    },[]);

  return (
    <div className="home-container">

      {/* CENTER SECTION */}
      <div className="center-wrapper">

        {/* MONITOR ICON */}
        <div className="monitor-icon">
          <img src={iconMonitor} alt="monitor" />
        </div>

        {/* WHITE CARD PANEL */}
        <div className="cards-container">

          <div className="card">
            <div className="title">Available Doctors</div>
            <img src={iconDoctor} className="card-icon" />
            <div className="value">{doctorCount}</div>
          </div>

          <div className="card">
            <div className="title">Available Nurses</div>
            <img src={iconNurse} className="card-icon" />
            <div className="value">{nurseCount}</div>
          </div>

          <div className="card">
            <div className="title">Indoor Patients</div>
            <img src={iconIndoor} className="card-icon" />
            <div className="value large">{indoorPatientsCount}</div>
          </div>

          <div className="card">
            <div className="title">Outdoor Patients</div>
            <img src={iconOutdoor} className="card-icon" />
            <div className="value large">{outdoorPatientsCount}</div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
