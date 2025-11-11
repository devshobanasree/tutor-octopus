import React, { useRef, useEffect } from "react";

const StudentLiveClass = ({ roomName }) => {
  const jitsiContainer = useRef(null);

  useEffect(() => {
    if (roomName) {
      const domain = "meet.jit.si";
      const options = {
        roomName: roomName,
        parentNode: jitsiContainer.current,
        userInfo: {
          displayName: "Student",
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

      // Clean up when component unmounts
      return () => api.dispose();
    }
  }, [roomName]);

  return (
    <div>
      {roomName ? (
        <div ref={jitsiContainer} style={{ width: "100%", height: "600px" }}></div>
      ) : (
        <p>Waiting for the teacher to start the class...</p>
      )}
    </div>
  );
};

export default StudentLiveClass;
