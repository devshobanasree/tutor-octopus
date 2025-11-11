import React, { useEffect, useState } from "react";
import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";


const MobilemenuNavbar = ({ userData }) => {

  const navigate = useNavigate();
  const location = useLocation();
  const [showToggle,setShowToggle] = useState(false)

  let profilename = sessionStorage.getItem("firstName").charAt(0);

  const clickToToggle = () => {
    setShowToggle(prev => !prev)
    console.log("abdbbbd")
  }

  const [navState, setNavState] = useState(false);

 



  const [showModalLogout, setShowModalLogout] = useState(false);
  const handleLogout = () => {
    setShowModalLogout(true);
  };

  const handleClose = () => {
    setShowModalLogout(false);
  };

  const handleConfirmLogout = () => {
    // Handle logout here
    setShowModalLogout(false);
    sessionStorage.removeItem("token");
    navigate("/Login_Role");
    setNavState(false); // Ensure navbar collapses after logout

  };

  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      navigate("/Login");
    }
  }, []);

  const handleLinkClick = () => {
    setNavState(false);
  };
  return (
    <div>
      <div className="desktop13">
        <nav className="navbar navbar-expand-lg navbar-light bg-light debhh fixed-top">

          <a className="navbar-brand">{location.pathname.substring(1)}</a>
          <CiShare2 className="share1" />{" "}
          <IoIosNotificationsOutline className="share1" />
          <Link to={location.pathname === "/Profile" ? "/Home" : "/Profile"}>
            <span className="tst">{profilename}</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
            onClick={clickToToggle}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </nav>
        <div style={{ transition: "max-height 0.4s ease-in-out" }}>
          <ul
            style={{
              display: showToggle ? "none" : "block",
              listStyleType: "none",
              padding: "0px",
            }}
          >
            <li class="nav-item">
              <Link to="/Home" className="nav-link nav-link1">
                Home
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Subscription" className="nav-link nav-link1">
                Subscribe
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Student" className="nav-link nav-link1">
                Student
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Attendence" className="nav-link nav-link1">
                Attendence
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Event_Calendar" className="nav-link nav-link1">
                Calendar
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/OnlineResources" className="nav-link nav-link1">
                {" "}
                Online Material
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Expenses_Revenue" className="nav-link nav-link1">
                Expenses & Revenue
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Quiz" className="nav-link nav-link1">
                Quiz
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/ExamFeatures" className="nav-link nav-link1">
                Exam Features
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Announcements" className="nav-link nav-link1">
                Announcements
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Website" className="nav-link nav-link1">
                {" "}
                Website
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/Business_Report" className="nav-link nav-link1">
                Business Report
              </Link>
            </li>
            <li className="nav-item">
              <button onClick={handleLogout} className="nav-link nav-link1">
                Log-Out
              </button>
            </li>
            <Modal show={showModalLogout} onHide={handleClose}>
              <Modal.Header closeButton>
                <Modal.Title>Logout</Modal.Title>
              </Modal.Header>
              <Modal.Body>Are you sure you want to log out?</Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                  No
                </Button>
                <Button variant="primary" onClick={handleConfirmLogout}>
                  Yes
                </Button>
              </Modal.Footer>
            </Modal>
          </ul>
        </div>
        <div></div>
      </div>
    </div>
  );
};

          // <div className="w-100">
          //    <div className="d-flex">

          //     <button
          //       className="navbar-toggler me-5"
          //       onClick={() => setNavState(!navState)}
          //     >
          //       <span className="navbar-toggler-icon"></span>
          //     </button>
            
          //   <div className="d-flex justify-content-between align-items-center w-100">
          //     <a className="navbar-brand ml-5">
          //       {location.pathname.substring(1)}
          //     </a>
          //     <div>
          //       <CiShare2 className="share1" />{" "}
          //       <IoIosNotificationsOutline className="share1" />
          //       <Link
          //         to={location.pathname === "/Profile" ? "/Home" : "/Profile"}
          //       >
          //         <span className="tst">{profilename}</span>
          //       </Link>
          //     </div>
          //   </div>
          //    </div>

          //   {/* <button
          //   onClick={() => setNavState(!navState)}
          //   className="navbar-toggler"
          //   type="button"
          // >
          //   <span className="navbar-toggler-icon"></span>
          // </button> */}
          //   {navState && (
          //     <div className="" id="navbarNav">
          //       <ul className="navbar-nav">
          //         <li class="nav-item">
          //           <Link to="/Home" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Home
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Subscription" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Subscribe
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Student" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Student
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Attendance" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Attendance
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Event_Calendar" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Calendar
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/OnlineResources" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             {" "}
          //             Online Material
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Expenses_Revenue" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Expenses & Revenue
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Quiz" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Quiz
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/ExamFeatures" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Exam Features
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Announcements" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Announcements
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Website" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             {" "}
          //             Website
          //           </Link>
          //         </li>
          //         <li class="nav-item">
          //           <Link to="/Business_Report" className="nav-link nav-link1" onClick={handleLinkClick}>
          //             Business Report
          //           </Link>
          //         </li>
          //         <li className="nav-item">
          //           <button
          //             onClick={handleLogout}
          //             className="nav-link nav-link1"
          //           >
          //             Log-Out
          //           </button>
          //         </li>
          //         <Modal show={showModalLogout} onHide={handleClose}>
          //           <Modal.Header closeButton>
          //             <Modal.Title>Logout</Modal.Title>
          //           </Modal.Header>
          //           <Modal.Body>Are you sure you want to log out?</Modal.Body>
          //           <Modal.Footer>
          //             <Button variant="secondary" onClick={handleClose}>
          //               No
          //             </Button>
          //             <Button variant="primary" onClick={handleConfirmLogout}>
          //               Yes
          //             </Button>
          //           </Modal.Footer>
          //         </Modal>
          //       </ul>
          //     </div>
          //   )}
          // </div>
//   );
// };

export default MobilemenuNavbar;
