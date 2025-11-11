import React, { useEffect, useState } from "react";
import { Button, Container, Navbar } from "react-bootstrap";
import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import "../../TutorPanel/SideNavbar/Topbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { deleteQuiz } from "../../apicalls/Questions";
import { toast } from "react-toastify";
import ConfirmationModal from "../../Components/ConfirmationModal";
import { useSelector } from "react-redux";
import { quizesData } from "../../redux/quizslice";
import { HeadingName } from "../../utils/constants.utils";
// import Top from './Top'
// import Home from '../Home'

const TopBar = ({ userData,type }) => {
  const role = sessionStorage.getItem("role");

  let profilename =
    sessionStorage.getItem("firstName").charAt(0) +
    sessionStorage.getItem("lastName").charAt(0);
  const navigate = useNavigate();

  const location = useLocation();
  const userId = sessionStorage.getItem("userId");
  const [showModal, setShowModal] = useState(false);
  const data = useSelector(quizesData);

  const handleDeleteClick = async () => {
    const quizId = location.pathname.split("/")[2];
    const payload = { userId, quizId };
    console.log(payload);
    const response = await deleteQuiz(payload);
    console.log(response);
    if (response.success === true) {
      toast.success(response.message);
      navigate("/Quiz"); //CHECK WHY THIS IS NOT WORKING
    } else {
      toast.info(response.message);
      setShowModal(true);
    }
  };

  const handleModalClick = async (value) => {
    if (value === "yes") {
      const quizId = location.pathname.split("/")[2];
      const payload = { userId, quizId };
      console.log(payload);
      const response = await deleteQuiz(payload);
      console.log(response);
      if (response.success === true) {
        toast.success(response.message);
        navigate("/Quiz");
      } else {
        toast.info(response.message);
      }
    } else {
      setShowModal(false);
    }
  };

  //console.log(location.pathname, "ooll");
  const pathSegments = location.pathname.split("/");
  const extractedSegment = pathSegments[1];

  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        width: "79%",
        left: "21%",
        zIndex: "1",
      }}
      className="bg-body-tertiaryb"
    >
      <Navbar className=" desktop1" style={{ height: "98px" , margin: "0px"}}>
        <Container style={{ paddingLeft: "2rem", paddingRight: "2rem" }}>
          <Navbar.Brand className="subscrip d-flex align-items-center">
            {!location.pathname.includes("/Quiz/") && (
              <h3 style={{ fontWeight: "700" }}>
                {HeadingName[extractedSegment]}
              </h3>
            )}
            {location.pathname.includes("/Quiz/") && (
              <div className="d-flex align-items-center">
                <span>
                  {location.pathname.split("/")[1]}/{data?.activeQuiz?.subject}
                </span>
                <Button
                  variant="link"
                  className="ms-2"
                  onClick={handleDeleteClick}
                >
                  <img
                    src="/img/delete.svg"
                    style={{ width: "1.5rem", height: "1.5rem" }}
                    alt=""
                  />
                </Button>
              </div>
            )}
          </Navbar.Brand>
          {/* <Home /> */}

          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              
              {/* <Link to='/Profile'><span className='tst'>{userData.firstName[0]+userData.lastName[0]}</span></Link> */}
              <Link
                to={location.pathname === "/AdminProfile" ? "/AdminHome" : "/AdminProfile"}
              >
                <span className="tst">Admin</span>
              </Link>
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {showModal && <ConfirmationModal handleModalClick={handleModalClick} />}
    </div>
  );
};

export default TopBar;
