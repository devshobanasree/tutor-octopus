import { FaBars } from "react-icons/fa6";
import "./Subscription.css";
import { useEffect, useRef, useState } from "react";
import "./Student.css";
import MobilemenuNavbar from "./SideNavbar/MobilemenuNavbar";
import Sidenavbar from "./SideNavbar/Sidenavbar";
import TopBar from "./SideNavbar/TopBar";
import StudentList from "./StudentList/StudentList";
import { json, Link, useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Col,
  Container,
  Dropdown,
  Form,
  InputGroup,
  Modal,
  Nav,
  Navbar,
  Row,
  Tab,
  Table,
  Tabs,
} from "react-bootstrap";
import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline, IoMdArrowDropdown } from "react-icons/io";
import Attendencelist from "./StudentList/AttendenceList";
import { toast } from "react-toastify";
import {
  AddStudentWithoutBatch,
  getStudentReadBatch,
  getStudentWithoutBatch,
} from "../apicalls/Student";
import { getStudentRouter, updateTeacherBatchRouter } from "../apicalls/User";
import { constants } from "../utils";

const Student = ({ userData }) => {
  const [Without_Batch_Students, set_without_batch_student] = useState([]);
  const [newSubject, setnewSubject] = useState("");
  const newset = Array.from(
    new Set(JSON.parse(sessionStorage.getItem("batch")))
  );
  const batchDetailsList = Array.from(
    new Set(JSON.parse(sessionStorage.getItem("batchDetails")))
  );

  const [key, setKey] = useState("home");
  const [show, setShow] = useState(false);
  const [batchList, setbatchList] = useState(newset);
  const [batchDetails, setbatchDetails] = useState({});
  //console.log(batchList);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [read_batch_student, set_read_batch_student] = useState([]);
  const [studentCounts, setStudentsCount] = useState(0);
  const [showRestrictedModal, setShowRestrictedModal] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
    getStudentWithoutBatchData();
  };
  // console.log(userData)

  const navigate = useNavigate();
  const batchvalue = useRef();
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      alert("YOU ARE NOT LOGGED IN! KINDLY LOGIN! CLICK OK BUTTON 2 TIMES");
      navigate("/Login");
    }
  }, []);

  const getStudentWithoutBatchData = async () => {
    debugger;
    const response = await getStudentWithoutBatch(
      sessionStorage.getItem("userId")
    );
    if (response.success === true) {
      set_without_batch_student(response.data);
      setStudentsCount(response.data.length);
      console.log("ananna");
      console.log(studentCounts);
    } else {
      toast.info(response.message);
    }

    // console.log(response);
  };

  const getStudentReadBatchData = async () => {
    const response = await getStudentReadBatch({
      id: sessionStorage.getItem("userId"),
      batch: selectedBatch,
    });
    if (response.success === true) {
      set_read_batch_student(response.data);
      console.log(response.data.length);
    } else {
      toast.info(response.message);
    }

    // console.log(response);
  };

  const handleAddSubject = () => {
    if (newSubject && !batchList.includes(newSubject)) {
      setbatchList([...batchList, newSubject]);
      setnewSubject("");
    }
  };

  const handleRemoveSubject = (index) => {
    setbatchList(batchList.filter((_, i) => i !== index));
  };

  const [selectedStudents, setSelectedStudents] = useState([]);

  const toggleSelect = (studentId) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter((id) => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };

  const handleSavebatch = async () => {
   // debugger
    // console.log(batchDetails,"..............................")
    const getbatchName = batchvalue?.current?.value;

    if (getbatchName.length === 0) {
      toast.info("Give name to this batch");
    } else if (getbatchName.length > 0) {
      if (batchList.includes(getbatchName.toLowerCase())) {
        toast.info("Batch name already exists");
        return;
      }
      setShow(false);
      toast.success("Added Batch");
      setbatchList((prevbatchList) => [
        ...prevbatchList,
        batchvalue.current.value,
      ]); // Update batchList array

      // Now that batchList has been updated, stringify it
      let sessionBatch = JSON.stringify([
        ...batchList,
        batchvalue.current.value,
      ]);
      let sessionBatchDetails = JSON.stringify([
        ...batchDetailsList,
        batchDetails,
      ]);

      //console.log(sessionBatch);
      sessionStorage.setItem("batch", sessionBatch);
      sessionStorage.setItem("batchDetails", sessionBatchDetails);

      const data = {
        batchname: getbatchName,
        id: sessionStorage.getItem("userId"),
        batchDetails: batchDetails,
      };
      const response = await updateTeacherBatchRouter(data);
      if (response.success === true) {
        setbatchDetails({});
      }
    }
  };

  const handleSelectBatch = (e) => {
    setSelectedBatch(e.target.value);
  };

  /* const checkStudentsCount =async (e) => {
    let response=await getStudentRouter(sessionStorage.getItem('userId'));
    console.log(response.data.length)
    const typeOfTeacher = sessionStorage.getItem("techerType");
    console.log(typeOfTeacher)
    if (response.data.length === 8 && typeOfTeacher === "free") {
      e.preventDefault();
      setShowRestrictedModal(true); 
      console.log("aniket sharma")
    }
  } */

  // Function to check if userType is free and show the restricted access modal

  const userType = sessionStorage.getItem("subscriptionType");

  const handleRestrictedAccess = async (e) => {


    if(JSON.parse(sessionStorage.getItem("batch")).length===0)
      {
      toast.info('kindly create a batch first');
      return
    }
    
    let response = await getStudentRouter(sessionStorage.getItem("userId"));
    //console.log(response);
    if (userType === "free" && response.data.length > 7) {
      e.preventDefault();
      setShowRestrictedModal(true); // Show modal instead of alert
    } else {
      navigate("/AddNewStudent");
    }
  };

  const handleCloseRestricted = () => {
    setShowRestrictedModal(false); // Close restricted modal
  };

  useEffect(() => {
    getStudentReadBatchData();
  }, [selectedBatch]);

  return (
    <div>
      {/* <MobilemenuNavbar userData={userData} /> */}

      <div className="container-fluid">
        <div className="row">
          {/* <nav class="col-md-3 d-none d-md-block bg-light sidebar">
            <Sidenavbar sideBarOptions={constants.TUTOROPTIONS} />
          </nav> */}
          {/* <main role="main" class="col-md-8 col-lg-9 sidebar5"> */}
          {/* <TopBar userData={userData} /> */}
          <div class="dashboard-header px-md-4">
            {/* <h1 class="h2">Dashboard</h1> */}
            {/* <TopBar userData={userData} /> */}
            <div className="dashboard-header px-md-4">
              {/* <h1 class="h2">Dashboard</h1> */}

              <Tabs
                id="controlled-tab-example"
                activeKey={key}
                onSelect={(k) => setKey(k)}
              >
                <Tab
                  eventKey="home"
                  title="Student"
                  style={{
                    borderRadius: "20px",
                  }}
                >
                  <div>
                    <Card className="addnewcard">
                      <Card.Header
                        className="header56"
                        style={{
                          borderTopLeftRadius: "20px",
                          borderTopRightRadius: "20px",
                        }}
                      >
                        <main class="manu">
                          <article
                            style={{
                              textAlign: "center",
                            }}
                          >
                            {" "}
                            {/* <Dropdown>
                            <Dropdown.Toggle
                              variant="success"
                              id="dropdown-basic"
                              className="addnewdg"
                            >
                              <span className="adggsh">
                                {" "}
                                Add New{" "}
                                <IoMdArrowDropdown
                                  className="IoMdArrowDropdown1"
                                  style={{ fontSize: "26px" }}
                                />
                              </span>
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="menu87">
                              {JSON.parse(sessionStorage.getItem("batch"))
                                .length > 0 ? (
                                <Button
                                  
                                  onClick={handleRestrictedAccess}
                                  style={{
                                    color: "black",
                                    marginLeft: "10px",
                                    textDecoration: "none",
                                    fontSize: "16px",
                                  }}
                                >
                                  Add New Student
                                </Button>
                              ) : (
                                <b>Please add a batch first!!</b>
                              )}
                            </Dropdown.Menu>
                          </Dropdown> */}
                            {sessionStorage.getItem("batch").length > 0 ? (
                              <Button
                                onClick={handleRestrictedAccess}
                                style={{
                                  marginLeft: "10px",
                                  textDecoration: "none",
                                  fontSize: "16px",
                                  borderRadius: "22px",
                                  color: "#fff",
                                  padding: "10px 20px",
                                }}
                              >
                                Add New Student
                              </Button>
                            ) : (
                              <b>Please add a batch first!!</b>
                            )}
                          </article>
                          <article
                            style={{
                              textAlign: "center",
                            }}
                          >
                            {" "}
                            {/* <Dropdown>
                              <Dropdown.Toggle
                                variant="success"
                                id="dropdown-basic"
                                className="addnewdg2"
                              >
                                <span className="adggsh">
                                  {" "}
                                  Import Student{" "}
                                  <IoMdArrowDropdown
                                    className="IoMdArrowDropdown"
                                    style={{ fontSize: "26px" }}
                                  />
                                </span>
                              </Dropdown.Toggle>

                              <Dropdown.Menu className="menu87">
                                <Button
                                  variant=""
                                  onClick={handleShow}
                                  style={{ border: "none" }}
                                  color="black"
                                >
                                  Add Students Batch
                                </Button>
                              </Dropdown.Menu>
                            </Dropdown> */}
                            {/* <Button
                              variant=""
                              onClick={handleShow}
                              style={{
                                marginLeft: "10px",
                                textDecoration: "none",
                                fontSize: "16px",
                                borderRadius: "22px",
                                color: "#fff",
                                padding: "10px 20px",
                                backgroundColor: "#0d6efd",
                              }}
                            >
                             Create New Batch
                            </Button> */}
                          </article>
                        </main>
                      </Card.Header>

                      <StudentList />
                    </Card>
                  </div>
                </Tab>
                <Tab
                  eventKey="batch"
                  title="Batches"
                  style={{
                    borderRadius: "20px",
                  }}
                >
                  <div>
                    <Card className="addnewcard">
                      <Card.Header className="header56">
                        <main class="manu">
                          <article>
                            {" "}
                            {/* <Dropdown>
                              <Dropdown.Toggle
                                variant="success"
                                id="dropdown-basic"
                                className="addnewdg2"
                              >
                                <span className="adggsh">
                                  {" "}
                                  Add Batch{" "}
                                  <IoMdArrowDropdown
                                    className="IoMdArrowDropdown"
                                    style={{ fontSize: "26px" }}
                                  />
                                </span>
                              </Dropdown.Toggle>

                              <Dropdown.Menu className="menu87">
                                <Button
                                  variant=""
                                  onClick={handleShow}
                                  style={{ border: "none" }}
                                >
                                  Add Students Batch
                                </Button>
                              </Dropdown.Menu>
                            </Dropdown> */}
                            <Button
                              variant=""
                              onClick={handleShow}
                              style={{
                                border: "none",
                                marginLeft: "10px",
                                textDecoration: "none",
                                fontSize: "16px",
                                borderRadius: "22px",
                                color: "#fff",
                                padding: "10px 20px",
                                backgroundColor: "#0d6efd",
                              }}
                            >
                              Add Students Batch
                            </Button>
                          </article>
                          <article
                            style={{
                              alignSelf: "center",
                            }}
                          >
                            {/* <Dropdown>
                              <Dropdown.Toggle
                                variant="success"
                                id="dropdown-basic"
                                className="addnewdg2"
                              >
                                <span className="adggsh">
                                  View Batch{" "}
                                  <IoMdArrowDropdown
                                    className="IoMdArrowDropdown"
                                    style={{ fontSize: "26px" }}
                                  />
                                </span>
                              </Dropdown.Toggle>

                              <Dropdown.Menu className="menu87">
                                <select
                                  value={selectedBatch}
                                  onChange={handleSelectBatch}
                                >
                                  <option value="Select Batch">
                                    Select Batch
                                  </option>
                                  {batchList.map((name, index) => (
                                    <option key={index} value={name}>
                                      {name}
                                    </option>
                                  ))}
                                </select>
                              </Dropdown.Menu>
                            </Dropdown> */}

                            <select
                              value={selectedBatch}
                              onChange={handleSelectBatch}
                              style={{
                                padding: "10px 20px",
                                borderRadius: "20px",
                                // color:'#fff',
                                // backgroundColor:'#0d6efd'
                              }}
                            >
                              <option value="Select Batch">Select Batch</option>
                              {batchList.map((name, index) => (
                                <option key={index} value={name}>
                                  {name}
                                </option>
                              ))}
                            </select>
                          </article>
                        </main>
                      </Card.Header>

                      <Table striped bordered hover>
                        <thead>
                          <tr>
                            {/* <th>sl.no</th> */}
                            <th>Name</th>
                            <th>email</th>
                            <th>select</th>
                          </tr>
                        </thead>
                        <tbody>
                          {read_batch_student.map((student, index) => (
                            <tr key={student.id}>
                              {/* <td>{index}</td> */}
                              <td>
                                {student.firstName + " " + student.lastName}
                              </td>

                              <td>{student.email}</td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </Card>
                  </div>
                </Tab>
              </Tabs>

              <Modal show={show} onHide={handleClose} animation={false}>
                <Modal.Header closeButton>
                  <Modal.Title>
                    <h5>Add Students under a new batch</h5>
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Batch Name</Form.Label>
                    <Form.Control
                      ref={batchvalue}
                      type="text"
                      className="forn89"
                      onChange={(e) =>
                        setbatchDetails((prevState) => ({
                          ...prevState,
                          batchname: e.target.value,
                        }))
                      }
                      value={batchDetails.batchname}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Class/Standard</Form.Label>
                    <Form.Control
                      type="Number"
                      className="forn89"
                      onChange={(e) =>
                        setbatchDetails((prevState) => ({
                          ...prevState,
                          class: e.target.value,
                        }))
                      }
                      value={batchDetails.class}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Add Subjects</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type="text"
                        placeholder=" new subject"
                        value={newSubject}
                        onChange={(e) => setnewSubject(e.target.value)}
                      />
                      <Button
                        variant="primary"
                        onClick={(e) => {
                          setbatchDetails((prevState) => ({
                            ...prevState,
                            subject:
                              prevState.subject?.length > 0
                                ? [...prevState.subject, newSubject]
                                : [newSubject],
                          }));
                          setnewSubject("");
                          // console.log(batchDetails,"..check")
                          // Clear the newSubject field after adding
                        }}
                      >
                        Add
                      </Button>
                    </InputGroup>
                  </Form.Group>
                  <ul className="mt-2">
                    <div className="row">
                      {batchDetails.subject?.map((subject, index) => (
                        <li
                          className="col-12 col-md-6 col-lg-6 mb-3 "
                          key={index}
                        >
                          {subject}{" "}
                          <Button
                            variant="danger"
                            onClick={() =>
                              setbatchDetails((prevState) => {
                                const newSubjects = [...prevState.subject];
                                newSubjects.splice(index, 1);
                                return {
                                  ...prevState,
                                  subject: newSubjects,
                                };
                              })
                            }
                          >
                            Remove
                          </Button>
                        </li>
                      ))}
                    </div>
                  </ul>

                  {/* <Button type="submit" color="success" className="grnext8">Save</Button> */}
                  <div className="floah">
                    <Button
                      onClick={handleSavebatch}
                      type="submit"
                      className="btnhj"
                    >
                      Save
                    </Button>
                    <Button onClick={handleClose} className="btnh1j">
                      Cancel
                    </Button>
                  </div>
                </Modal.Body>
              </Modal>

              <Modal show={showRestrictedModal} onHide={handleCloseRestricted}>
                <Modal.Header closeButton>
                  <Modal.Title>Restricted Access</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  This feature is only available for subscribed users.
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="primary" onClick={handleCloseRestricted}>
                    OK
                  </Button>
                </Modal.Footer>
              </Modal>
            </div>
            {/* </main> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Student;
