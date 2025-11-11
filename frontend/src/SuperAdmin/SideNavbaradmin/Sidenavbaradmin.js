import React, { useState } from 'react'

import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Col, Container, Row, Modal, Button } from 'react-bootstrap';
import './index.css'
import { ADMINOPTIONS } from '../../utils/constants.utils';
import { ADMIN_MAIN_OPTIONS } from '../../utils/routesType';

const Sidenavbaradmin = () => {
    const navigate = useNavigate();
      const location = useLocation();
      const pathSegments = location.pathname.split("/");
      const extractedSegment = pathSegments[1];
      console.log(extractedSegment, "jjex");
    
      const [showModalLogout, setShowModalLogout] = useState(false);
      const [showRestrictedModal, setShowRestrictedModal] = useState(false); // State for restricted access modal
      
      const handleLogout = () => {
        setShowModalLogout(true);
      };
    
      const handleCloseLogout = () => {
        setShowModalLogout(false);
      };

      const handleConfirmLogout = () => {
        setShowModalLogout(false);
        sessionStorage.clear();
        navigate("/Login_Role");
      };
    
      const pathname = location.pathname;


    return (
        <div>
            <div class="sidebar-sticky">
            <ul
          class="nav flex-column text-white text-white-default fixed-top"
          style={{
            width: "21%",
            paddingTop: "18px",
            paddingBottom: "3px",
            backgroundColor: "#1177FE",
          }}
        >
            <li className=" ">
                        <Link to="/AdminHome" className="NavbarHead nav-link mb-2">
                          {" "}
                          <img src="/img/tutordash.png" className="logoimgy " alt=" " />
                          <span className="tutorl0go">Tutor Octopus</span>
                        </Link>
             </li>
            </ul>
            <div style={{ marginTop: "5rem" }}>
                {
                ADMIN_MAIN_OPTIONS.map((route) => {
                                return (
                                  <React.Fragment key={route.pathName}>
                                    <NavLink
                                      to={route?.pathName}
                                      className={`
                                        sideNavBlock
                                       d-flex align-items-center text-decoration-none  ${
                                         (pathname === route?.pathName ||
                                           pathname?.includes(route?.otherPathName)) &&
                                         `active`
                                       } `}
                                    >
                                      <img src={route?.icon} alt="Dashboard Icon" />
                                      <p>{route?.name}</p>
                                    </NavLink>
                                  </React.Fragment>
                                );
                              })
               }

<ul class="nav flex-column text-white text-white-default">
            <li className="nav-item">
              <button
                onClick={handleLogout}
                className="navlinkjh nav-link d-flex align-items-center w-100"
                style={{ padding: "12px 35px" }}
              >
                <img src="/img/Logout.png" className="logoimgy1" alt="" />
                <div>Log-Out</div>
              </button>
            </li>
          </ul>


            </div>

             <Modal show={showModalLogout} onHide={handleCloseLogout}>
                      <Modal.Header closeButton>
                        <Modal.Title>Logout</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>Are you sure you want to log out?</Modal.Body>
                      <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseLogout}>
                          No
                        </Button>
                        <Button variant="primary" onClick={handleConfirmLogout}>
                          Yes
                        </Button>
                      </Modal.Footer>
                    </Modal>
            </div>
        </div>
    )
}

export default Sidenavbaradmin
