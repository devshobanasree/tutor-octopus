import { JitsiMeeting } from "@jitsi/react-sdk";
import { useState, useEffect } from "react";
import { HttpClient } from "./server/client/http";
import { toast } from "react-toastify";


//JITSI MEET COMPONENT FOR LIVE CLASSES 
const Testings = (props) => {
  const [externalApi, setExternalApi] = useState(null);
  
  // Get user role from session storage (assumed stored previously)
  const userRole = sessionStorage.getItem("role"); // "moderator" or "participant"
  const displayName = `${sessionStorage.getItem("firstName")} ${sessionStorage.getItem("lastName")}`;

  useEffect(() => {
    if (externalApi) {
      externalApi.addListener("participantRoleChanged", (event) => {
        if (event.role === "moderator") {
          console.log("You are now the moderator");
          
        }
      });

      if (userRole !== "moderator") {
        // Prevent participants from unmuting themselves
        externalApi.executeCommand("disableAudioToggle", true);
      }
    }
  }, [externalApi]);

  return (
    <div style={{ width: "100%", height: "600px", overflowY: "auto" }}>
      <JitsiMeeting
        domain="meet.jit.si"
        roomName={props?.roomName}
        configOverwrite={{
          startWithAudioMuted: true,
          disableModeratorIndicator: true,
          enableEmailInStats: false,
          prejoinPageEnabled: false, // Skip pre-join screen
          disableSelfAudioToggle: userRole !== "Institute", // Only moderator can unmute
        }}
        interfaceConfigOverwrite={{
          DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
        }}
        userInfo={{
          displayName: displayName,
        }}
        onApiReady={(api) => {
          setExternalApi(api);

          if (userRole === "Institute") {

            console.log("You are now the moderator");
          } else {

            console.log("You are a participant");
          }
        }}
        getIFrameRef={(iframeRef) => {
          iframeRef.style.height = "600px";
        }}
      />
      
      <div>
        <button type="button" className="btn btn-danger" onClick={async()=>{
            try{
                    const response = await HttpClient.put(
                      `/event/updateById`,{
                        _id:props.roomName.split('/')[0],
                        status:"end"
                      }
                     
                    );
                    props.setStartClass(false)
                    console.log(response?.data);
            
                  }catch(err){
                    toast.error(err?.response?.data?.message)
                  }
        }}>
          END Class
        </button>
      </div>
    </div>
  );
};

export default Testings;
