import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import Header from "../Header";

const LoginRole = () => {
  const navigate = useNavigate(); // Use useNavigate for navigation

  const handleImageClick = (role) => {
    // Navigate to the login page with the selected role
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="container-fluid">
      <div className="row" style={{ height: "15vh" }}>
        <Header />
      </div>
      <div className="row" style={{ margin:'0 auto', marginTop:'2rem' }}>
        <div className="col-md-4 col-12">
          <div className="text-center">
            <div
              className="p-4"
              style={{ height: "60vh", cursor: "pointer" }}
              onClick={() => handleImageClick("Teacher")}
            >
              <div
                className="d-flex align-items-center justify-content-center border border-2 rounded-4"
                style={{ height: "100%" }}
              >
                <img
                  src={`/img/teacher.png`}
                  alt="Teacher"
                  className="img-fluid"
                  style={{
                    width: "300px",
                    height: "300px",
                    maxWidth: "80%",
                    cursor: "pointer",
                  }}
                />
              </div>
            </div>
            <h3>Login as Teacher </h3>
          </div>
        </div>
        <div className="col-md-4 col-12">
          <div className="text-center">
            <div
              className="p-4"
              style={{ height: "60vh", cursor: "pointer" }}
              onClick={() => handleImageClick("Student")}
            >
              <div
                className="d-flex align-items-center justify-content-center border border-2 rounded-4"
                style={{ height: "100%" }}
              >
            <img
              src={`/img/student_1.png`}
              alt="Student"
              className="img-fluid"
              style={{
                width: "300px",
                height: "300px",
                maxWidth: "80%",
                cursor: "pointer",
              }}
            />
              </div>
            </div>
            <h3>Login as Student </h3>
          </div>
        </div>
        <div className="col-md-4 col-12">
          <div className="text-center">
            <div
              className="p-4"
              style={{ height: "60vh", cursor: "pointer" }}
              onClick={() => handleImageClick("Institute")}
            >
              <div
                className="d-flex align-items-center justify-content-center border border-2 rounded-4"
                style={{ height: "100%" }}
              >
            <img
              src={`/img/institute.png`}
              alt="Institute"
              className="img-fluid"
              style={{
                width: "300px",
                height: "300px",
                maxWidth: "80%",
                cursor: "pointer",
              }}
            />
              </div>
            </div>
            <h3>Login as Institute Tutor </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRole;
