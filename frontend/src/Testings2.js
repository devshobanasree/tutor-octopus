import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";
import JitsiComponent from "./Testings";
const socket = io("https://tutor-octupus-office.onrender.com");
const StudentDashboard = () => {
  const [isClassLive, setIsClassLive] = useState(false);
  useEffect(() => {
    // Check if the class is live when the component mounts
    const fetchClassStatus = async () => {
      const response = await axios.get("https://tutor-octupus-office.onrender.com/is-class-live");
      setIsClassLive(response.data.live);
    };
    fetchClassStatus();
    // Listen for class start/end events
    socket.on("classStarted", () => {
      setIsClassLive(true);
      alert("Class has started!");
    });
    socket.on("classEnded", () => {
      setIsClassLive(false);
      alert("Class has ended!");
    });
    return () => {
      socket.off("classStarted");
      socket.off("classEnded");
    };
  }, []);
  return (
    <div>
      <h1>Student Dashboard</h1>
      {isClassLive ? (
        <div>
          <p>Class is live!</p>
          <JitsiComponent roomName="LiveClassRoom" />
        </div>
      ) : (
        <p>No class is live right now.</p>
      )}
    </div>
  );
};
export default StudentDashboard;