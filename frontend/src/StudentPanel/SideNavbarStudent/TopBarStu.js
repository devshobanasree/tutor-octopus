import React, { useEffect } from "react";
import { Container, Modal, Navbar, Spinner } from "react-bootstrap";
import { CiCircleQuestion, CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import "./TopbarStu.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ReadNotification } from "../../apicalls/notification";
import { setNotificationLength } from "../../redux/notificationslice";
import { useDispatch, useSelector } from "react-redux";
import { studentsHeadingName } from "../../utils/constants.utils";
import { HttpClient } from "../../server/client/http";

// import Top from './Top'
// import Home from '../Home'

const TopBarStu = () => {
  //PANKAJ--->PAN---(0,3)


  const navigate = useNavigate();
  const dispatch=useDispatch();
  const location = useLocation();
  const [notificationModal, setnotificationModal] = useState(false);
  const [notificationList, setnotificationList] = useState([]);
  const [notificationLength, setnotificationLength] = useState(0);
  const [loading,setLoading]=useState(false);

  const handleCloseNotification = () => {
    setnotificationModal(false);
  };
 

  const currentNotificationLength = useSelector((state) => {
    return state.notificationLength.notificationLength;
  });

  

 
  

  const handleNotificationRead = async () => {
    const notification = await HttpClient.get('/Notification/read')
    if (notification) {
      // console.log(notification)

      setnotificationList(notification?.data?.data?.notifications);
      // dispatch(setNotificationLength(notification.data.length)) 
      // sessionStorage.setItem('notificationLength',notification.data.length)    
      setnotificationLength(notification?.data?.data?.unreadCount)
      
    }
  };

  const pathSegments = location.pathname.split('/');
const extractedSegment = pathSegments[2];
console.log(pathSegments.includes('today-sessions'), "exsegg");

useEffect(() => {
  handleNotificationRead()
}, [])

  return (
    <>
    <div style={{
      position: "fixed",
      top: "0",
      width: "79%",
      left: "21%",
      zIndex: "1",
    }}
    className="bg-body-tertiaryb"

    >
      <Navbar className="desktop1" style={{ height: "98px" }}>
        <Container style={{ paddingLeft: "2rem", paddingRight: "2rem" }}>
          <Navbar.Brand className="subscrip">
            {/* {location.pathname.slice(1)}   */}
            <span className="text-capitalize">{studentsHeadingName[extractedSegment]}</span>
          </Navbar.Brand>
          {/* <Home /> */}

          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              <div className="d-flex">
              
              <CiCircleQuestion className="share1" />
              {/* <IoIosNotificationsOutline       
              className='share1' /> */}
             <div className="dropdown position-relative">
  {notificationLength > 0 && <span className="notifSpan">{notificationLength}</span>}

              {
                loading===false?
                <img
                className="dropdown-toggle share1"
                type="button"
                id="dropdownMenuButton"
                aria-haspopup="true"
                aria-expanded="false"
                src="/img/notification.png"
                onClick={async () => {
                  setnotificationModal((prev) => !prev);
                  if(notificationModal===true){
                    setLoading(true);
                    const response=await HttpClient.put('/Notification/read');
                    setLoading(false)
                    if(response?.status===200){
                        handleNotificationRead()
                    }
                  }
                  //console.log("Notification Modal:", !notificationModal);
                }}
                alt=""
              />:
              <Spinner/>
              }

  {notificationModal && (
     <div style={{width:'250px',overflowY:"auto",maxHeight:"400px"}} className={`dropdown-menu mt-1 me-5 ${notificationModal ? "show" : ""}`} aria-labelledby="dropdownMenuButton">
     {notificationList.length > 0 ? (
       notificationList.map((item, index) => (
        <div className="card border-primary mb-3 mx-2" style={{maxWidth:"18rem"}} key={index}>
  <div className="card-body text-primary bg-light">
  <h5 class="card-title">{item?.title}</h5>
  <p class="card-text">{item?.description}</p>
  </div>
</div>

       ))
     ) : (
       <div className="d-flex fw-bold fs-5">There is no notification to show</div>
     )}
   </div>
  )}
</div>

              </div>
              
              {/* <Link to='/Profile'><span className='tst'></span></Link> */}
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* <Modal show={notificationModal} onHide={handleCloseNotification}>
        <Modal.Header closeButton>
          <Modal.Title>Notification List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {notificationList.length > 0 ? (
            notificationList.map((item, index) => (
              <div class="card">
                <div class="card-body">
                  <h5 class="card-title">{index + 1}</h5>
                  <p class="card-text">{item?.title}</p>
                  <a href="#" class="btn btn-primary">
                    Delete
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="d-flex fw-bold fs-5">
              There is no notification to show
            </div>
          )}
        </Modal.Body>
      </Modal> */}
    </div>
    </>

  );
};

export default TopBarStu;
