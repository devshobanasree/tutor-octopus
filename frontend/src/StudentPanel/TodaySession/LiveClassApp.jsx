import React, { useState } from "react";
import StudentLiveClass from "./StudentLiveClass";  
import TeacherLiveClass from "../../TuitionPanel/Dashboard/TeacherLiveClass";

const LiveClassApp = () => {
  const [roomName, setRoomName] = useState(null);

  const handleClassStart = (room) => {
    console.log("Class started with room:", room);
    setRoomName(room); // Share the room name with the student
  };

  return (
    <div>
      <h1>Live Class Platform</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Teacher Component */}
        <div style={{ flex: 1 }}>
          <h2>Teacher's Panel</h2>
          <TeacherLiveClass onClassStart={handleClassStart} />
        </div>

        {/* Student Component */}
        <div style={{ flex: 1 }}>
          <h2>Student's Panel</h2>
          <StudentLiveClass roomName={roomName} />
        </div>
      </div>
    </div>
  );
};

export default LiveClassApp;
