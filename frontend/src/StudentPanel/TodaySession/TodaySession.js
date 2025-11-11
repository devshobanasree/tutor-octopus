import React, { useState } from "react";
import { useEffect } from "react";

import { Button, Card, Stack } from "react-bootstrap";
import MobilemenuNavbarStu from "../SideNavbarStudent/MobilemenuNavbarStu";
import SidenavbarStu from "../SideNavbarStudent/SidenavbarStu";
import TopBarStu from "../SideNavbarStudent/TopBarStu";
import io from 'socket.io-client';


import "./TodaySession.css";

import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import axios from "axios";
import StudentLiveClass from "./StudentLiveClass";
import { HttpClient } from "../../server/client/http";
const TodaySession = () => {
  const [sessionsToday, setTodaysSessions] = useState([]);
  const [todaysDate, setTodaysdate] = useState("");
  const [classStart,setStartClass]=useState(false);
  const [roomName,setRoomName]=useState('');
  // localStorage.debug = "socket.io-client:socket";
  // const socket = io('http://localhost:9000'); 

  // Output: 01/01/2024 (or the current date in the desired format)


  const handleClassStart=(event)=>{
    setRoomName(`${event?._id}/${event?.lesson}`);
    setStartClass(true)
  }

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
        { _id: sessionStorage.getItem("userId"),role:"student" }
      ); // Axios automatically parses JSON
      const data = response?.data?.data;
      const onlySessionsToday = data?.filter(
        (each) => each.date === formattedDate
      );
      setTodaysSessions(onlySessionsToday);
    };

    getTodaysSessions();


    // socket.on('eventUpdated', (updatedEvent) => {
    //   setTodaysSessions((prevEvents) =>
    //     prevEvents.map((event) =>
    //       event._id === updatedEvent._id ? { ...event, status: updatedEvent.status } : event
    //     )
    //   );
    // });

    // // Cleanup listener on component unmount
    // return () => {
    //   socket.off('eventUpdated');
    // };


  }, []);



  //console.log(sessionsToday, "sessionss");
  
  

  return (
    <div
      className="dashboard-header px-md-4"
      style={{ padding: "0px 0px 70px 0px" }}
    >
      {/* <Tabs
          defaultActiveKey="session-1"
          id="fill-tab-example"
          className="mb-3  nnnlooj"
          fill
        >
          <Tab eventKey="session-1" title="Session-1" className="session5">
            <Card className="addnewcard899bbb">
              <table className="table thy">
                <tbody className="thy">
                  <tr className="thy">
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE117</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE198</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE234</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Card>
            <Button className="aboutinsnbh my-5">Reset</Button>
          </Tab>
          <Tab eventKey="session-2" title="Session-2" className="session5">
            <Card className="addnewcard899bbb">
              <table className="table thy">
                <tbody className="thy">
                  <tr className="thy">
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE117</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE198</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE234</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Card>
            <Button className="aboutinsnbh my-5">Reset</Button>
          </Tab>
          <Tab eventKey="session-3" title="Session-3" className="session5">
            <Card className="addnewcard899bbb">
              <table className="table thy">
                <tbody className="thy">
                  <tr className="thy">
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE117</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE198</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE234</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Card>
            <Button className="aboutinsnbh my-5">Reset</Button>
          </Tab>
          <Tab eventKey="session-4" title="Session-4" className="session5">
            <Card className="addnewcard899bbb">
              <table className="table thy">
                <tbody className="thy">
                  <tr className="thy">
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE117</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE198</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE234</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>CHE121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>CHE121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>MEC121</p>
                    </td>
                  </tr>
                  <tr>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "black" }}>PEA121</p>
                    </td>
                    <td className="thy">
                      <p style={{ color: "#FF1818" }}>PEA121</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Card>
            <Button className="aboutinsnbh my-5">Reset</Button>
          </Tab>
        </Tabs> */}

      <section class="columnsstudent">
        {sessionsToday?.length > 0 ? (
          <div class='row'>
            {sessionsToday?.map((event) => (
          <div className="col-md-6 col-lg-4 mb-4" key={event._id}>
            <div
              className={`card shadow-sm ${
                event.status === "start" ? "border-danger" : "border-primary"
              }`}
              style={{ padding: "20px", borderRadius: "10px" }}
            >
              {/* Card Header */}
              <div
                className={`card-header text-white ${
                  event?.status === "start" ? "bg-danger" : "bg-primary"
                } d-flex align-items-center justify-content-between`}
                style={{ padding: "10px", borderRadius: "5px" }}
              >
                <span>
                  <i
                    className={`bi ${
                      event?.status === "start" ? "bi-exclamation-circle-fill" : "bi-calendar-check-fill"
                    } me-2`}
                  ></i>
                  {event?.status==="start" && <strong>This class is live</strong>}
                  {event?.status==="upcoming" &&<strong>Upcoming class at {event?.startTime}</strong>}
                
                  {event?.status==="end" && <strong>This class is over</strong>}
                </span>
              </div>

              {/* Card Body */}
              <div className="card-body" style={{ padding: "15px" }}>
                <h5 className="card-title fw-bold">{event?.title}</h5>
                <p className="fw-bold text-muted mb-2">
                  Subject: <span style={{ color: "#000" }}>{event?.subject}</span>
                </p>
                <hr />
                <p className="card-text">
                  View details: {event?.description}
                </p>
                {
                  event?.status==="start" &&
                  <button 
                   onClick={()=>handleClassStart(event)}
                   className="btn btn-danger w-100 mt-2">
                  Join the class
                </button>
                }
              </div>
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
      </section>

       {
        classStart===true &&
        <StudentLiveClass
        roomName={roomName}
      /> 
       }
    </div>
  );
};

export default TodaySession;
