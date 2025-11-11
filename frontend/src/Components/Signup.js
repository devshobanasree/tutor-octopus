import { useState, useEffect } from "react";
// import "../Testings.css";

import {
  Button,
  Card,
  Col,
  Container,
  Form,
  FormLabel,
  Modal,
  Row,
} from "react-bootstrap";
// import '../Login.css'
import Header from "../Header";
import Footer from "../Footer";
import { toast } from "react-toastify";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { OtpUser, RegisterUser } from "../apicalls/User";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import Lazyloading from "../BackendComp/Lazy";
import RoleBased from "../BackendComp/RoleBased";
import { HttpClient } from "../server/client/http";

const Signup = () => {
  // const initialValues = { firstName: "", email: "", password: "" };
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    businessName: "",
    businessType: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const navigate = useNavigate();
  const [loading, setloading] = useState(false);

  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const [otp, setOtp] = useState();
  const [otpModalOpen, setOtpModalOpen] = useState(false);
 // const [selectedRole, setSelectedRole] = useState("Student");
  const location=useLocation();

  //const params = new URLSearchParams(location.search);
  //const role = params.get('role');
 // console.log(role)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setData({ ...data, [name]: value });
  // };
  const [isChecked, setIsChecked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [otprelease, setotprelease] = useState(0);

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };
  // Function to handle form submission

  //  const handleSubmit = (e) => {
  //   // e.preventDefault();
  //   setFormErrors(validate(data));
  //   setIsSubmit(true);
  // };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setOtp(null);
    // const verified=false;
    const otpsent = 0;
    setFormErrors(validate(data));
    console.log(Object.keys(formErrors).length === 0);
    if (Object.keys(formErrors).length === 0) {
      if (!isChecked) {
        setShowModal(true);
        return;
      }
      setloading(true);
      const response=await HttpClient.post('/register',data);
      setloading(false);
      if(response?.data?.success===true){
        toast.info(response?.data?.message);
        navigate('/Login_Role')
        setData(null);
        return
      }
      toast.error(response?.data?.message);

      //console.log(response,".................response")


     
    }
     else {
      setOtpModalOpen(false);
      return;
    }
  };

  const handleOtpVerification = async () => {
    // Perform OTP verification here, e.g., calling an API
    // Assuming you have an API function for OTP verification

    if (otp == otprelease) {
      setloading(true);
      const response = await RegisterUser(data);
      setOtp();

      if (response) {
        setloading(false);

        if (response.success === false) {
          setIsSubmit(false);
          toast.error(response.message);

          setotprelease(0);
          setOtpModalOpen(false);
        } else if (response.success === true) {
          //console.log(response);
          toast.success(response.message);
          // alert(response.message)
          navigate("/Login_Role");
          // setIsSubmit(false)
        }
      }
    } else {
      // Handle OTP verification failure, show error message, etc.
      toast.error("Invalid OTP. Please try again.");
      setOtp(null);
    }
  };

  // const handleOtpget = async () => {
  //     //event.preventDefault();
  //     // console.log(data)
  //     setloading(true);
  //     // console.log(loading)

  //     if (response) {

  //         setloading(false)
  //         if (response.success === false) {
  //             //  alert(response.message)
  //             toast.info(response.message);
  //         }
  //         else if (response.success === true) {
  //             toast.success("Enter the otp sent in your mail");
  //             return response.data

  //             // alert(response.message)
  //         }

  //     };
  // }
  // const handleRoleChange = (role) => {
  //   setSelectedRole(role);
  // };

  const validate = (values) => {
    const errors = {};
    const regex1 = /^[a-zA-Z ]*$/;
    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$");
    if (!values.firstName) {
      errors.firstName = "**firstName is required**";
    } else if (!regex1.test(values.firstName)) {
      errors.firstName = "**This only take character**";
    }

    if (!values.lastName) {
      errors.lastName = "**lastName is required**";
    } else if (!regex1.test(values.lastName)) {
      errors.lastName = "**This only take character**";
    }

    if (!values.email) {
      errors.email = "Email is required**";
    } else if (!regex.test(values.email)) {
      errors.email = "This is not a valid email format!";
    }

    const passwordStrengthRegex =
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[a-zA-Z]).{6,10}$/;
    if (!values.password) {
      errors.password = "Password is required**";
    } else if (values.password.length < 6) {
      errors.password = "**Password must be more than 4 characters**";
    } else if (values.password.length > 10) {
      errors.password = "**Password cannot exceed more than 10 characters**";
    } else if (!passwordStrengthRegex.test(values.password)) {
      errors.password =
        "**Password must contain at least one uppercase letter, one lowercase letter, one number, one special character**";
    }

    if (!values.businessName) {
      errors.businessName = "**businessName is missing**";
    }

    if (!values.businessType) {
      errors.businessType = "**businessType is missing**";
    }

    return errors;
  };

  useEffect(() => {
    // console.log(otprelease);
  }, [otprelease]);

  useEffect(() => {
    console.log(formErrors);
    if (Object.keys(formErrors).length === 0) {
      return;
    } else {
      setOtpModalOpen(false);
    }
  }, [formErrors]);

  return (
    <div>
      <Header />
      <div className="new-wrapper">
        <h1 className="Signup1" id="SignIn">
          Sign up Here!
        </h1>
        <p className="lets">Lets Start the Journey </p>
        <section
          id="advertisers"
          class="advertisers-service-sec pt-5 pb-5 mb-5"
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
                    {/* {loading ? (
                                            <Lazyloading />
                                        ) : ( */}

                    <Form className="form9180" onSubmit={handleSubmit}>
                      <Form.Group className="mb-4" controlId="formBasicname">
                        {/* <center><h6>Select Your Role</h6></center> */}

                        {/* <RoleBased onRoleChange={handleRoleChange} /> */}
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="formBasicname">
                        <Form.Control
                          className=" FormControl3"
                          type="text"
                          name="firstName"
                          placeholder="Enter your first name"
                          value={data.firstName}
                          onChange={handleChange}
                          readOnly={otprelease.toString().length > 1}
                        />
                        <p className="pform">{formErrors.firstName}</p>
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="formBasicname">
                        <Form.Control
                          className=" FormControl3"
                          type="text"
                          name="lastName"
                          placeholder="Enter your last name"
                          value={data.lastName}
                          onChange={handleChange}
                          readOnly={otprelease.toString().length > 1}
                        />
                        <p className="pform">{formErrors.lastName}</p>
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="formBasicname">
                        <Form.Control
                          className=" FormControl3"
                          type="text"
                          name="email"
                          placeholder="Enter your Email Address"
                          value={data.email}
                          onChange={handleChange}
                          readOnly={otprelease.toString().length > 1}
                        />
                        <p className="pform">{formErrors.email}</p>
                      </Form.Group>
                      <Form.Group className="mb-4" controlId="formBasicname">
                        <div className="eyese">
                          <Form.Control
                            className=" FormControl3 meyese "
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Pick a password"
                            value={data.password}
                            onChange={handleChange}
                            readOnly={otprelease.toString().length > 1}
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
                        <p className="pform">{formErrors.password}</p>
                      </Form.Group>
                      
                        <>
                          <Form.Group
                            className="mb-4"
                            controlId="formBasicname"
                          >
                            <Form.Control
                              className=" FormControl3"
                              type="text"
                              name="businessName"
                              placeholder="Enter your business name "
                              value={data.businessName}
                              onChange={handleChange}
                              readOnly={otprelease.toString().length > 1}
                            />
                            <p className="pform">{formErrors.businessName}</p>
                          </Form.Group>

                          <Form.Select
                            aria-label="Default select example"
                            className="FormControl3"
                            onChange={handleChange}
                            value={data.businessType}
                            name="businessType" // Add name attribute to ensure handleChange updates the correct field
                            readOnly={otprelease.toString().length > 1}
                          >
                            <option disabled value="">
                              Enter your business type
                            </option>{" "}
                            {/* Add disabled and empty value for placeholder */}
                            <option value="PrivateTutor">
                              I am a Private Tutor
                            </option>
                            <option value="Institute">
                              I am a Tuition Center
                            </option>{" "}
                            {/* Removed extra space after "Center" */}
                          </Form.Select>
                        </>
                     

                      <p className="pform">{formErrors.businessType}</p>
                      <Row className="my-3">
                        <Col sm={1}>
                          <Form.Check
                            type="checkbox"
                            checked={isChecked}
                            onChange={handleCheckboxChange}
                          />
                          <Modal
                            show={showModal}
                            onHide={() => setShowModal(false)}
                          >
                            <Modal.Header closeButton>
                              <Modal.Title>Alert</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                              Please agree to the Terms of Service and Privacy
                              Policy.
                            </Modal.Body>
                            <Modal.Footer>
                              <Button
                                variant="secondary"
                                onClick={() => setShowModal(false)}
                              >
                                Close
                              </Button>
                            </Modal.Footer>
                          </Modal>
                        </Col>
                        <Col sm={11}>
                          <span className="ForgetPassword2">
                            {" "}
                            I agree to the
                            <Link
                              to="/TermsofService"
                              target="_blank"
                              style={{ color: "#0a58ca" }}
                            >
                              Terms of Service
                            </Link>
                            <b style={{ color: "black", fontWeight: "400" }}>
                              and
                            </b>
                            <Link
                              to="/PrivacyPolicy"
                              target="_blank"
                              style={{ color: "#0a58ca" }}
                            >
                              {" "}
                              Privacy Policy
                            </Link>{" "}
                            .
                          </span>
                        </Col>
                      </Row>

                    {
                      loading?
                      <Lazyloading/>
                      :
                      <Button className="VOIR_LESPRODUITSbn99 " type="submit">
                      Create account
                    </Button>
                    }
                    </Form>

                    {/* ) */}
                  </Card>
                  <br></br> <br></br> <br></br>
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

      <Modal show={otpModalOpen} onHide={() => setOtpModalOpen(false)}>
        <Modal.Header>
          <Modal.Title>Verify Your Email</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="otp">
              <Form.Label>Enter OTP sent to your email</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          {/* <Button variant="secondary" onClick={() => setOtpModalOpen(false)}>
            Close
          </Button> */}
          <Button variant="primary" onClick={handleOtpVerification}>
            Verify OTP
          </Button>
        </Modal.Footer>
      </Modal>
      <Footer />
    </div>
  );
};
export default Signup;

//email validation to be handled

// const isValidEmail=(email)=>{

//

//   const a = regex.test(email)

//   console.log(a)
// }

// isValidEmail("aa@aa.com")  // true
// isValidEmail("aa+1@aa.com") // true

// isValidEmail("aa@aa.com+1") // false
// isValidEmail("aa@++++.com") // false
// isValidEmail("Ggh__+788888888@----++.com") //false
