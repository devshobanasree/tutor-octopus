import axios from "axios";
import React, { useRef, useEffect, useState } from "react";

const TeacherLiveClass = ({ onClassStart }) => {
  const jitsiContainer = useRef(null);
  const [roomName, setRoomName] = useState(`Class-${Date.now()}`); // Unique room name
  const [classStarted, setClassStarted] = useState(false);


  const handleClassStart=async ()=>{
    try{
        const response=await axios.post(`${process.env.REACT_APP_URL}/liveClass/create`,{
          managedBy:sessionStorage.getItem('userId')
        });
        if(response.status==200){
          setClassStarted(true);
        }

    }catch(err){

    }

    
  }

  useEffect(() => {
    if (classStarted) {
      const domain = "meet.jit.si";
      const options = {
        roomName: roomName,
        parentNode: jitsiContainer.current,
        userInfo: {
          displayName: "Teacher",
        },
        configOverwrite: {
          prejoinPageEnabled: false,
        },
        interfaceConfigOverwrite: {
          SHOW_JITSI_WATERMARK: false,
          SHOW_WATERMARK_FOR_GUESTS: false,
        },
      };

      const api = new window.JitsiMeetExternalAPI(domain, options);

      // Notify the parent (student functionality) about the room name
      if (onClassStart) onClassStart(roomName);

      // Clean up when component unmounts
      return () => api.dispose();
    }
  }, [classStarted, roomName, onClassStart]);

  return (
    <div>
      {!classStarted ? (
        <button onClick={handleClassStart}>Start Class</button>
      ) : (
        <div ref={jitsiContainer} style={{ width: "100%", height: "600px" }}></div>
      )}
    </div>
  );
};

export default TeacherLiveClass;
