import React, { useState } from "react";
import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Modal, Button, Form } from "react-bootstrap";

const MobilemenuNavbarStu = ({ sideBarOptions }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [notificationModal,setnotificationModal]=useState(false);

  const [showModalLogout, setShowModalLogout] = useState(false);
  const [navState, setNavState] = useState(false);
  //let profilename=sessionStorage.getItem('firstName').charAt(0);
  const handleLogout = () => {
    setShowModalLogout(true);
  };

  const handleClose = () => {
    setShowModalLogout(false);
  };


  const handleCloseNotification=()=>{
    setnotificationModal(false)
  }
  

  const handleConfirmLogout = () => {
    // Handle logout here
    setShowModalLogout(false);
    sessionStorage.removeItem("token");
    navigate("/Login");
    setNavState(false); // Ensure navbar collapses after logout
  };

  const navigateToLink = (path) => {
    setNavState(false); // Collapse the navbar
    navigate(path);
  };

  return (
    <div>
      <div className="desktop13">
        <nav className="navbar navbar-expand-lg navbar-light bg-light debhh fixed-top d-block">
          <button
            onClick={() => setNavState(!navState)}
            className="navbar-toggler"
            type="button"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="d-flex justify-content-between">
            <CiShare2 className="share1" />
            <IoIosNotificationsOutline
              onClick={() => setnotificationModal(!notificationModal)}
              className="share1"
            ></IoIosNotificationsOutline>
            <Link to={location.pathname === "/Profile" ? "/Home" : "/Profile"}>
              <span className="tst"></span>
            </Link>
          </div>
          {/* {profilename} */}

          {navState && (
            <div>
              <ul className="navbar-nav">
                {sideBarOptions.map((item, index) =>
                  item.name === "Logout" ? (
                    <li className="nav-item" key={index}>
                      <button
                        onClick={handleLogout}
                        className="nav-link nav-link1"
                      >
                        Log-Out
                      </button>
                    </li>
                  ) : (
                    <li className="nav-item" key={index}>
                      <button
                        onClick={() => navigateToLink(item.route)}
                        className="nav-link nav-link1"
                      >
                        {item.name}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </nav>
      </div>
      <Modal show={showModalLogout} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Logout</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to logout?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirmLogout}>
            Logout
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={notificationModal} onHide={handleCloseNotification}>
        <Modal.Header closeButton>
          <Modal.Title>Notification List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
       {[0,1,2,3].map((item)=>(
        <div key={item} class="card">
            <div class="card-body">
              <h5 class="card-title">Special title treatment</h5>
              <p class="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" class="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>

       ))} 
          
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default MobilemenuNavbarStu;
