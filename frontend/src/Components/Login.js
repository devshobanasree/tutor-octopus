import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  FormLabel,
  Row,
} from "react-bootstrap";
import "./Login.css";
import Header from "../Header";
import Footer from "../Footer";
import { toast } from "react-toastify";
import { Link, json, useLocation, useNavigate } from "react-router-dom";
import { LoginUser } from "../apicalls/User";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import RoleBased from "../BackendComp/RoleBased";
import { useDispatch } from "react-redux";
import { setStudentDetails } from "../redux/studentSlice";
import { setUserData, userData } from "../redux/userSlice";
import { requestFCMToken } from "../utils/firebase.utils";

const Login = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState("Student");
  const [fcmToken,setfcmToken]=useState();
  const location=useLocation();
  const params = new URLSearchParams(location.search);
  const role = params.get('role');
  const [data, setData] = useState({
    email: "",
    password: "",
     role:role,
     fcmToken:fcmToken
  });
  const [loading, setloading] = useState(false);
  

  const navigate = useNavigate();
  const dispatch=useDispatch();
  

  // Function to handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

 
  // Function to handle form submission
  const handleSubmit = async (event) => {
   // debugger
    
    event.preventDefault();
    console.log(data,"........58");
    setloading(true);
    console.log(loading);
    try{
     // debugger
      const fcmToken=await requestFCMToken();
      console.log(fcmToken,"..........64")
       data.fcmToken=fcmToken;
      const response = await LoginUser(data);

    if (response) {
      console.log(response.message);
      setloading(false);
      // if(response.success===false && response.navigate){
      //   toast.info(response.message);
      //   navigate(response.navigate)
      // }
     if (response.success === false) {
        //  alert(response.message)
        toast.info(response.message);
      } 
      
      
      else if (
        response.success === true &&
       (response?.data?.role === "PrivateTutor" || response?.data?.role ==='institute-tutor') 
      ) {
        toast.success(response.message + " " + response.data.role);
        // navigate('/TutorHome',{state:response.data})
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem("refreshToken", response.data.refToken);
        sessionStorage.setItem("userId", response.data.id);
        sessionStorage.setItem("firstName", response.data.firstName);
        sessionStorage.setItem("lastName", response.data.lastName);
        sessionStorage.setItem("batch", JSON.stringify(response.data.batch));
        sessionStorage.setItem("batchDetails", JSON.stringify(response.data.batchDetails));
        sessionStorage.setItem("subscriptionType", response?.data?.subscriptionType);
        sessionStorage.setItem("role", response.data.role);
        onLogin(response.data);
        dispatch(setUserData(response?.data));
       
        navigate("/Home");

        // alert(response.message)
      } else if(response.success === true &&
        response.data.role === "Student") {
         // //debugger;
        toast.success(response.message + " " + response.data.role);
        // dispatch(setStudentDetails(response.data));
        //temp -solution
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem("userId", response.data.userId);
        sessionStorage.setItem("currentClass",response.data.currentClass)
        dispatch(setStudentDetails(response.data));
        
        
        
        // navigate('/TutorHome',{state:response.data})
        onLogin(response.data);
        navigate("/student/today-sessions");
      }
      else if(response.success===true && response.data.role==="Institute"){
        debugger
        console.log("done")
        toast.info("Login success")
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem("userId", response.data.id);
        sessionStorage.setItem("firstName", response.data.firstName);
        sessionStorage.setItem("lastName", response.data.lastName);
        sessionStorage.setItem("role", response.data.role);
        sessionStorage.setItem("batch", JSON.stringify(response.data.batch));
        sessionStorage.setItem("batchDetails", JSON.stringify(response.data.batchDetails));
        //set the redux state here...
        dispatch(setUserData(response?.data));
        fetchFCMToken();
        
        navigate('/Dashboard_institute')
      }
    }

    }catch(err){
      toast.error(err.message?err.message:"there is some error")

    }
  };

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };




  //fetch FCM-Token for push notification
  const fetchFCMToken=async()=>{
    try{
      const token=await requestFCMToken();
      setfcmToken(token);
      console.log(token,"..............150");
    }catch(err){
      console.log("Error getting fcm token",err);
    }
  }

  useEffect(() => {
    sessionStorage.removeItem("token");
  }, []);

  return (
    <div>
      <Header />
      <div className="new-wrapper">
        {/* <h1 className="Signup1">Sign in as a Tutor</h1> */}
        <h1 className="Signup1">Sign in as {role}</h1>
        {/* <img  className="lets"style={{"width":"200px",height:"200px"}} src={role==='Teacher'?'/img/Student_role.png':'/img/Student_role.png'}/> */}
        {/* <p className="lets">Lets Start the Journey </p> */}

        <div className="text-center"></div>
        <section
          id="advertisers"
          class="advertisers-service-sec pt-5 pb-5  mb-5"
          style={{
            backgroundImage: "url('./img/signup.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            padding: "90px 0px 90px 0px",
          }}
        >
          <div class="container">
            <div class="row mt-5 mt-md-4 row-cols-1 row-cols-sm-1 row-cols-md-3 justify-content-center">
              <div class="col"></div>
              <div class="col bkoo">
                <div class="service-card2">
                  <Card className="card576">
                    <h1 className="Signup2">Let’s get started!</h1>
                    {/* <h6 >Choose User-type and add credentials</h6> */}
                    {loading ? (
                      <div class="spinner-border" role="status">
                        <span class="sr-only"></span>
                      </div>
                    ) : (
                      <>
                        <Form className="form9180" onSubmit={handleSubmit}>
                          <br></br>
                          <br></br>
                          {/* <RoleBased onRoleChange={handleRoleChange} /> */}
                          <Form.Group
                            className="mb-4"
                            controlId="formBasicEmail"
                          >
                            <Form.Control
                              className=" FormControl3"
                              type="email"
                              name="email"
                              placeholder="Email"
                              required
                              onChange={handleChange}
                              value={data.email}
                            />
                          </Form.Group>

                          <div className="eyese">
                            <Form.Control
                              className=" FormControl3 meyese "
                              type={showPassword ? "text" : "password"}
                              name="password"
                              placeholder="password"
                              value={data.password}
                              onChange={handleChange}
                              required
                              style={{border:'none'}}
                            />
                            <button
                              type="button"
                              className="btn btn-link"
                              style={{ color: "black" }}
                              onClick={togglePasswordVisibility}
                            >
                              {showPassword ? <FaEyeSlash /> : <FaEye />}{" "}
                              {/* Eye icons */}
                            </button>
                          </div>
                          <div className="text-right ForgetPassword">

                          <Link to="/ForgetPassword" className="">
                            Forget Password ?
                          </Link>
                          </div>

                        <div className="VOIR_LESPRODUITSbn9">
                        <Button
                            className=""
                            type="submit"
                          >
                            Sign in
                          </Button>
                        </div>
                        </Form>

                        {(role === "Teacher" || role === "Institute")
                            && 
                            (<h5 className="notres">Not Registered ?</h5>) 
                            &&
                            (                           <Link
                              to={`/signup?role=${role}`}
                              className="notres1"
                            >
                              Sign Up
                            </Link>
                          
                        )}
                      </>
                    )}
                    {/* {
                                            loading===true &&
                                            <p>loading...</p>
                                        } */}
                  </Card>
                  <br></br> <br></br> <br></br> <br></br> <br></br> <br></br>{" "}
                  <br></br> <br></br> <br></br> <br></br> <br></br> <br></br>
                </div>
              </div>
              <div class="col"></div>
            </div>
          </div>
        </section>
      </div>
      <div style={{ backgroundColor: "#1d3748" }} className="bg76">
        <Container>
          <Row>
            <Col sm={6}>
              <h5 style={{ color: "white" }}>
                Keep up to date — Get e-mail updates
              </h5>
              <p style={{ color: "white" }}>
                Stay tuned for the latest company news.
              </p>
            </Col>
            <Col sm={6}>
              <Form>
                <div className="d-flex my-2">
                  <Form.Control
                    type="text"
                    className="form1"
                    placeholder="Enter e-mail Address"
                  />

                  <Button variant="" className="btn809" type="button">
                    Subscribe Now
                  </Button>
                </div>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
