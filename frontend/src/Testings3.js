import React from "react";
import axios from "axios";
const TeacherDashboard = () => {
  const startClass = async () => {
    await axios.post("https://tutor-octupus-office.onrender.com/start-class");
    alert("Class started!");
  };
  const endClass = async () => {
    await axios.post("https://tutor-octupus-office.onrender.com/end-class");
    alert("Class ended!");
  };
  return (
    <div>
      <h1>Teacher Dashboard</h1>
      <button onClick={startClass}>Start Class</button>
      <button onClick={endClass}>End Class</button>
    </div>
  );
};
export default TeacherDashboard;