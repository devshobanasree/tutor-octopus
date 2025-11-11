import React, { useEffect, useState } from "react";

import { Col, Container, Row, Modal, Button, Stack } from "react-bootstrap";

import { Dropdown, Navbar } from "react-bootstrap";
import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { SiTypescript } from "react-icons/si";
import { FaBars } from "react-icons/fa";

import "./Dash.css";
import App1 from "../App1";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Sidenavbar from "./SideNavbar/Sidenavbar";
import TopBar from "./SideNavbar/TopBar";
import MobilemenuNavbar from "./SideNavbar/MobilemenuNavbar";
import { userName } from "../utils/constants.utils";
import TeacherLiveClass from "../TuitionPanel/Dashboard/TeacherLiveClass";
import axios from "axios";
import Testings from "../Testings";
import { toast } from "react-toastify";
import { HttpClient } from "../server/client/http";

const Home = ({ userData }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      navigate("/Login");
    }
  }, []);

  // const location = useLocation();
  // // Accessing the data passed during navigation
  // const userData = location.state;
  // const firstName = userData && userData.firstName ? userData.firstName : '';
  // const lastName = userData && userData.lastName ? userData.lastName : '';
  //console.log(userData);
  // console.log(userData.name[0])
  //  const IconName = userData && userData.name && userData.name.length > 0 ? userData.name[0] : '';
  // const navigate = useNavigate();
  // const [showModalLogout, setShowModalLogout] = useState(false);

  // const handleLogout = () => {
  //   setShowModalLogout(true);
  // };

  // const handleClose = () => {
  //   setShowModalLogout(false);
  // };

  // const handleConfirmLogout = () => {
  //   // Handle logout here
  //   setShowModalLogout(false);
  //   sessionStorage.removeItem('token');
  //   navigate('/Login')

  // };
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-US");
  const [sessionsToday, setTodaysSessions] = useState([]);
  const [todaysDate, setTodaysdate] = useState("");
  const [startClass,setStartClass]=useState(false);
  const [roomName,setRoomName]=useState('');
  //console.log(formattedDate);
  //   const userDataString = sessionStorage.getItem('userData');
  // if (userDataString) {
  //     var userData1 = JSON.parse(userDataString);
  //     console.log(userData1)
  //     // Now you can use userId as needed
  // }
  // else {

  // }

  const handleStartClass = async (event) => {
    const currentTime = new Date();
  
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
    const dateToday = new Date();

    const day = String(dateToday.getDate()).padStart(2, "0"); // Get day and pad with 0 if needed
    const month = String(dateToday.getMonth() + 1).padStart(2, "0"); // Get month (0-based) and pad
    const year = dateToday.getFullYear(); // Get full year

    const formattedDate = `${day}/${month}/${year}`;
    setTodaysdate(formattedDate);

    console.log(formattedDate);

    const getTodaysSessions = async () => {
      debugger;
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
    <>
      {/* {sessionStorage.getItem('token') && <MobilemenuNavbar userData={userData}/>} */}
      {/* <nav className="col-md-2 d-none d-md-block bg-light sidebar">
          {sessionStorage.getItem('token') && <Sidenavbar/>}  
          </nav> */}

      {/* <main role="main" className="col-md-9 col-lg-10 "> */}
      {/* {sessionStorage.getItem('token') &&<TopBar userData={userData}/>} */}

          <div className="dashboard-header px-md-4">
            <h4 className="">Lets get Started BUDDY, {userName}</h4>

        <Row>
          <Col sm={12}>
            <div
              className="container bnnbcon scrollb mb-2 rounded rounded-4"
              style={{ background: "#fff" }}
            >
              <div className="progress-container">
                {/* <div className="progress" id="progress"></div> */}
                <div className="d-flex align-items-center flex-column justify-content-center text-center">
                  <img
                    src="./img/createAccount.png"
                    className="circle1 active"
                    width={100} // Adjust the width as needed
                    alt="Create Account"
                  />
                  <p className="mt-2">Create Account</p>
                </div>

              {
                sessionStorage.getItem('role')!=='institute-tutor' &&
                <div className="d-flex align-items-center flex-column justify-content-center text-center">
                <Link to="/AddNewStudent">
                  <img
                    src="./img/des1.png"
                    className="circle nn"
                    width={90}
                    alt=""
                  />{" "}
                  <span className="create5">Add Student</span>{" "}
                </Link>
              </div>
              }
                <div className="d-flex align-items-center flex-column justify-content-center text-center">

                    <img
                      style={{cursor:"po"}}
                      onClick={()=>navigate('/Event_Calendar')}
                      src="./img/des2.png"
                      className="circle "
                      width={90}
                      alt=""
                    />{" "}
                    <span className="create5">Schedule Event</span>{" "}
                  
                </div>
                <div className="d-flex align-items-center flex-column justify-content-center text-center">
                  <img
                    src="./img/des3.png"
                    className="circle "
                    width={90}
                    alt=""
                  />{" "}
                  <span className="create5"> You have got it</span>{" "}
                </div>
              </div>
            </div>
          </Col>
        </Row>

        <div className="container d-flex flex-wrap">
          <div className="row mt-md-3 row-cols-2 row-cols-sm-1 row-cols-md-4 justify-content-center">
            <div className="col">
              <div className="service-card">
                <div className="icon-wrapper">
                  <img src="./img/Calendar.png" className="imhhg" alt="" />
                </div>
                <h5 className="text-center text-white my-3">{sessionsToday?.length}</h5>
                <p className="text-center text-white">
                  Events left this<br></br> week
                </p>
              </div>
            </div>
            <div className="col">
              <div className="service-card">
                <div className="icon-wrapper">
                  <img src="./img/mon.png" className="imhhg1" alt="" />
                </div>
                <h5 className="text-center text-white my-3">0</h5>
                <p className="text-center text-white">
                  Payment received<br></br> this month
                </p>
              </div>
            </div>
            <div className="col">
              <div className="service-card">
                <div className="icon-wrapper">
                  <img src="./img/price.png" className="imhhg2" alt="" />
                </div>
                <h5 className="text-center text-white my-3">RS.00.0</h5>
                <p className="text-center text-white">
                  Projected Revenue<br></br> this month
                </p>
              </div>
            </div>
            <div className="col">
              <div className="service-card">
                <div className="icon-wrapper">
                  <img src="./img/user.png" className="imhhg3" alt="" />
                </div>
                <h5 className="text-center text-white my-3">10</h5>
                <p className="text-center text-white">Active Students</p>
              </div>
            </div>
          </div>
        </div>
        <hr></hr>
        {/* <div>
          <img src="./img/Calendar.png" className="calender5" alt="" />
          <p
            className="text-center my-4"
            style={{ color: "black", fontWeight: "700" }}
          >
            There's nothing on your schedule for {formattedDate}
          </p>
        </div> */}
       {
        startClass===false?
        <section class="columnsstudent">
        {sessionsToday?.length > 0 ? (
        
        <div className="row">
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
                  View details: {event?.description.substring(0,60)}<b>...</b>
                </p>
               
              </div>
              <div className="card-footer bg-primary text-white">
              
                  
                  <button onClick={()=>handleStartClass(event)} className="btn btn-primary w-100">
                  Start the class
                </button>
                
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
        </section>:
        <>
        <Testings roomName={roomName} setStartClass={setStartClass} /> 
        </>
        
       }
        {/* <TeacherLiveClass /> */}
      </div>

      {/* </main> */}
    </>
  );
};

export default Home;
