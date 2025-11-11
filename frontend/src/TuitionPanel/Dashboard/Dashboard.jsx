import React, { useEffect, useState } from "react";
import { FaUserGraduate, FaBook, FaChalkboardTeacher, FaDollarSign } from "react-icons/fa";
import { FiActivity } from "react-icons/fi";
import "./Dashboard.css";
import { toast } from "react-toastify";
import axios from "axios";
import TeacherLiveClass from "./TeacherLiveClass";
import { HttpClient } from "../../server/client/http";
import Lazyloading from "../../BackendComp/Lazy";
import Testings from "../../Testings";

const Dashboard = () => {
  const [stats, setStats] = useState([]);
   const [sessionsToday, setTodaysSessions] = useState([]);
     const [startClass,setStartClass]=useState(false);
     const [todaysDate, setTodaysdate] = useState("");
     const [roomName,setRoomName]=useState('');
     const [loading,setLoading]=useState(false);

  const getDashboardData = async () => {
    try {
     // debugger
     setLoading(true)
      const response = await HttpClient.get(`/institute/getDashboardData`, {
         instituteId: sessionStorage.getItem("userId") ,
      });
      setLoading(false)

      if (response) {
        const data = response.data;
        const dynamicStats = [
          { name: "Total Students", value: data.totalStudents, icon: <FaUserGraduate />, color: "blue" },
          { name: "Total Batches", value: data.totalBatches, icon: <FaBook />, color: "green" },
          { name: "Faculty Members", value: data.totalFaculty, icon: <FaChalkboardTeacher />, color: "yellow" },
          { name: "Monthly Revenue", value: "$50,000", icon: <FaDollarSign />, color: "red" }, // Static for now
          { name: "Total Events ", value: data.totalEvents, icon: <FiActivity />, color: "purple" },
        ];

        setStats(dynamicStats);
      }
    } catch (err) {
      setLoading(false)
      toast.error(err?.response?.data?.message || "Failed to fetch dashboard data");
    }
  };


   const handleStartClass = async (event) => {
      const currentTime = new Date();
     // debugger
      // Extract event start time (e.g., "01:00") and convert to Date
      const [eventStartHours, eventStartMinutes] = event.startTime.split(':').map(Number);
      const [eventEndHours, eventEndMinutes] = event.endTime.split(':').map(Number);
      const eventStartTime = new Date();
      const eventEndTime = new Date();
      eventStartTime.setHours(eventStartHours, eventStartMinutes, 0, 0);
      eventEndTime.setHours(eventEndHours, eventEndMinutes, 0, 0);
      //debugger;
      // Compare current time with event time
      if (currentTime <eventStartTime){
        toast.info('cannot start class before scheduled time');
        setStartClass(false)
      }
      else if(currentTime>eventEndTime){
        toast.info('this class is over');
        setStartClass(false)
      }
        
       else {
        //alert(`Class cannot be started before ${event.startTime}`);
        //debugger
        try{
          const response = await HttpClient.put(
            `/event/updateById`,{
              _id:event?._id,
              status:"start"
            }
           
          );
          console.log(response?.data);
  
        }catch(err){
          toast.error(err?.response?.data?.message)
        }
        setStartClass(true);
        setRoomName(`${event?._id}/${event?.lesson}`);
      }
    };


  useEffect(() => {
    getDashboardData();
  }, []);



   useEffect(() => {
      const dateToday = new Date();
  
      const day = String(dateToday.getDate()).padStart(2, "0"); // Get day and pad with 0 if needed
      const month = String(dateToday.getMonth() + 1).padStart(2, "0"); // Get month (0-based) and pad
      const year = dateToday.getFullYear(); // Get full year
  
      const formattedDate = `${day}/${month}/${year}`;
      setTodaysdate(formattedDate);
  
      console.log(formattedDate);
  
      const getTodaysSessions = async () => {
        //debugger;
        const response = await HttpClient.get(
          `/event/readById`,
             { _id: sessionStorage.getItem("userId"),role:'teacher' },
        ); // Axios automatically parses JSON
        const data = response?.data?.data;
        const onlySessionsToday = data?.filter(
          (each) => each.date === formattedDate
        );
        setTodaysSessions(onlySessionsToday);
      };
  
      getTodaysSessions();
    }, [startClass]);

  return (
    <div className="dashboard">
      <div className="dashboard-columns">
       {
        loading===false?
        <>
        {stats.map((stat, index) => (
          <div key={index} className={`cardDash card-${stat.color}`}>
            <div className="card-icon">
              {stat.icon}
              <h2 className="card-title">{stat.name}</h2>
            </div>
            <div className="card-details">
              <p className="card-value">{stat.value}</p>
            </div>
          </div>
        ))}
        </>
        :
        <>
       
        <Lazyloading/>
        </>
       }
      </div>
     {
      startClass===false?
      <>
      {sessionsToday?.length > 0 ? (
        
        <div className="row mt-2">
        {sessionsToday.map((event) => (
          <div className="col-md-6 col-lg-4 mb-4" key={event._id}>
             <div className="card" style={{width:"300px"}}>
            <div className="card-header bg-primary text-white d-flex gap-2">
            <i className="bi bi-alarm"></i>
                  {event?.status==="start" && <strong>This class is live</strong>}
                  {event?.status==="upcoming" &&<strong>Upcoming class at {event?.startTime}</strong>}
                
                  {event?.status==="end" && <strong>This class is over</strong>}
            </div>
              <div className="card-body">
              <h5 className="card-title">Topic</h5>
              <h2 className="card-text">{event?.lesson}</h2>
                {/* <h5 className="card-title">{event?.lesson}</h5> */}
                <p className="card-text mb-2">Subject: <b>{event?.subject}</b></p>
                <p className="card-text">
                  View details: {event.description.substring(0,10)}<b>...</b>
                </p>
               
              </div>
              {
                event?.status === "upcoming" &&
                <div className="card-footer bg-primary text-white">

                  <button onClick={() => handleStartClass(event)} className="btn btn-primary w-100">
                    Start the class
                  </button>

                </div>
              }
            </div>
          </div>
        ))}
      </div>
          
        ) : (
          <>
            <div>
              <img src="./img/Calendar.png" className="calender5" alt="" />
              <p
                className="text-center my-4"
                style={{ color: "black", fontWeight: "700" }}
              >
                There's nothing on your schedule for today
              </p>
            </div>
          </>
        )}
      </>
      :
        <>
        <Testings roomName={roomName} setStartClass={setStartClass}  /> 
        </>
     }
    </div>
  );
};

export default Dashboard;
