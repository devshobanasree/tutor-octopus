import React, { useEffect, useState } from "react";
import TopBar from "../SideNavbar/TopBar";
import MobilemenuNavbar from "../SideNavbar/MobilemenuNavbar";
import Sidenavbar from "../SideNavbar/Sidenavbar";

import { CiSearch } from "react-icons/ci";

import { FaRegEdit } from "react-icons/fa";

import "./StudentList.css";

import Dropdown from "react-bootstrap/Dropdown";

import { RiDeleteBin5Line } from "react-icons/ri";

import {
  Col,
  Container,
  Nav,
  Row,
  Stack,
  Pagination,
  Form,
  Modal,
  Button,
  Card,
} from "react-bootstrap";
import { DeleteStudentRouter } from "../../apicalls/Student";
import Lazyloading from "../../BackendComp/Lazy";
import { PhoneInput } from "react-international-phone";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link } from "react-router-dom";
import { getStudentRouter, updateStudentRouter } from "../../apicalls/User";
import BatchList from "../../BackendComp/BatchList";
const StudentList = ({ userData }) => {
  // const itemsPerPage = 8; // Change this to the desired number of items per page
  // const [currentPage, setCurrentPage] = useState(1);
  const [searchTitle, setSearchTitle] = useState("");
  const [data, setData] = useState([]);
  console.log("data1", data);
  const [search, SetSearch] = useState("");
  const [filter, setFilter] = useState([]);

  //------------------------------------

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); // Number of cards per page
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValue, setFilterValue] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [emaildata, setEmailData] = useState({
    email: "",
  });
  // const [batch, setBatch] = useState([]);
  let batch = [];

  // Filter and search logic
  const filteredData = data.filter(
    (value) =>
      // value.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      filterValue === "" || value._id === filterValue
  );

  console.log(filteredData, "llaa");

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const paginatedData = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  console.log(paginatedData, "paginatedData");

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const [show, setShow] = useState(false);

  // Unique categories for filter dropdown
  const uniqueCategories = [...new Set(data.map((item) => item._id))];

  const handleClose = () => setShow(false);
  const handleShow = (id) => {
    sessionStorage.setItem("editId", id);
    let email = sessionStorage.getItem("editId");

    setFormData({ ...formData, email: email });
    setShow(true);
  };
  const [loading, setloading] = useState(false);

  const handleDeleteStudent = async (recieve) => {
    // setloading(true);
    // console.log(loading)
    //const data=

    let emaildata = { email: recieve };
    const response = await DeleteStudentRouter(emaildata);
    if (response.success === true) {
      //alert(response.deletedStudent.email + "  is deleted successfully")
      getStudent();
      setShowModalLogout(false);
    }
    //console.log()
  };

  const [showModalLogout, setShowModalLogout] = useState(false);
  const handleShowdeleteStudent = (id) => {
    sessionStorage.setItem("id", id);
    setShowModalLogout(true);
  };

  const handleClosedeleteStudent = () => {
    setShowModalLogout(false);
  };

  const initialValues = {
    price: "",
    mobileNumber: "",
    batch: "",
    lessonCategory: "",
    managedBy: sessionStorage.getItem("userId"),
  };

  const [formData, setFormData] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await updateStudentRouter(formData);

    // Log the updated form data when it's guaranteed to be updated
    console.log("Form submitted with data:", formData);

    if (response.success === true) {
      // Assuming getStudent() fetches updated student data
      getStudent();
      //console.log(response);
      setShow(false);
    }
  };

  useEffect(() => {
    const newset = Array.from(
      new Set(JSON.parse(sessionStorage.getItem("batch")))
    );
    batch = newset;
    // setBatch(newset);
  }, []); // empty dependency array to run only once on mount

  const getStudent = async () => {
    // let emaildata = { email: recieve }
    const response = await getStudentRouter(sessionStorage.getItem("userId"));
    console.log(response);
    if (response.success === true) {
      //alert(response.deletedStudent.email + "  is deleted successfully")
      // getStudentRouter()
      // setShowModalLogout(false)
      setData(response.data);
      setFilter(response.data);
      //console.log(data);
    }
  };

  useEffect(() => {
    getStudent();
  }, []);

  ///////morning  code
  // const filteredData = data.filter(value => value._id.toLowerCase().includes(searchTitle.toLowerCase()));

  // Calculate the index range for the current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Slice the data based on the calculated index range
  // const paginatedData = filteredData.slice(startIndex, endIndex);

  const handleTitleChange = (value) => {
    setSearchTitle(value);
    setCurrentPage(1); // Reset to the first page when the title filter changes
  };

  return (
    <div>
      <Container>
        <Row>
          <Col sm={12}>
            <Stack direction="horizontal" gap={3} className="row56">
              <div className="p-2 ms-auto">
                <div></div>
              </div>
            </Stack>

            <div style={{ overflowX: "auto" }}>
              {data.length === 0 ? (
                // Rendered when data is empty
                <Card.Body className="addstutnet1">
                  <img src="./img/addstutent.png" className="addstutnet" />
                  <h5 className="text-center " style={{ marginTop: "-20px" }}>
                    You don't have any students yet
                  </h5>
                  <p className="text-center">
                    Add your students so you can take their attendance, and
                    more.
                  </p>
                  {/* <Dropdown>
                    <Dropdown.Toggle
                      variant="success"
                      id="dropdown-basic"
                      className="addnewdg8 addnewdg11"
                    >
                      <span className="adggshnn">
                        Add New{" "}
                        <IoMdArrowDropdown
                          className="IoMdArrowDropdown1"
                          style={{ fontSize: "26px" }}
                        />
                      </span>
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="menu87">
                      <Link
                        to="/AddNewStudent"
                        style={{
                          color: "black",
                          marginLeft: "10px",
                          textDecoration: "none",
                          fontSize: "16px",
                        }}
                      >
                        Add New Student
                      </Link>
                    </Dropdown.Menu>
                  </Dropdown> */}
          
                  
                </Card.Body>
              ) : (
                // Rendered when data is not empty
                <div style={{ overflow: "auto", height: "80vh" }}>
                  <table className="table table-striped">
                    <thead className="head56 fixed">
                      <tr className="head56">
                        <th className="th78">Sl no.</th>
                        <th className="th78">FirstName</th>
                        <th className="th78">LastName</th>
                        <th className="th78">Email</th>
                        <th className="th78">Batch</th>
                        <th className="th78">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedData.map((value, index) => (
                        <tr key={index}>
                          <td>{index + 1 + (currentPage - 1) * 10}</td>
                          <td>{value.firstName}</td>
                          <td>{value.lastName}</td>
                          <td>{value.email}</td>
                          <td
                            style={{
                              color: value?.batch?.length > 0 ? "black" : "red",
                            }}
                          >
                            {value.batch.length > 0
                              ? value.batch
                              : "No Batch Assignment"}
                          </td>
                          <td>
                            <button
                              onClick={() => handleShow(value.email)}
                              className="btn btn- bnnbtn"
                            >
                              <FaRegEdit style={{ color: "green" }} />
                            </button>
                            <button
                              onClick={() =>
                                handleShowdeleteStudent(value.email)
                              }
                              className="bnnbtn"
                            >
                              <RiDeleteBin5Line style={{ color: "red" }} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <Modal show={showModalLogout} onHide={handleClosedeleteStudent}>
              <Modal.Header closeButton>
                <Modal.Title>Delete this student</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to delete this student?
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClosedeleteStudent}>
                  No
                </Button>
                <Button
                  variant="primary"
                  onClick={() =>
                    handleDeleteStudent(sessionStorage.getItem("id"))
                  }
                >
                  Yes
                </Button>
              </Modal.Footer>
            </Modal>

            <Modal show={show} onHide={handleClose} animation={false}>
              <Modal.Header closeButton>
                <Modal.Title>
                  <h5>Edit Student Details</h5>
                </Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {/* <Form onSubmit={handleEditStudent}> */}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Price</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      style={{ borderRadius: "30px" }}
                      name="price"
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select from below</option>
                      <option value="100">₹ 100.00 Per Lesson</option>
                      <option value="200">₹ 200.00 Per Lesson</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Mobile Number</Form.Label>
                    <PhoneInput
                      defaultCountry="in"
                      onChange={(value) =>
                        handleChange({
                          target: { name: "mobileNumber", value },
                        })
                      }
                      name="mobileNumber"
                      type="text"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formBasicEmail">
                    <Form.Label>Batch</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      style={{ borderRadius: "30px" }}
                      name="batch"
                      onChange={handleChange}
                    >
                      <option value="">Select from Batch</option>
                      {/* {batch.map((item) => (
                          <option value={item}>{item}</option>
                        ))} */}

                      <BatchList />
                      {/* <option value="Batch-1">Batch-1</option>
                                            <option value="Batch-2">Batch-2</option> */}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Lesson</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      style={{ borderRadius: "30px" }}
                      name="lessonCategory"
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Lesson</option>
                      <option value="Lesson-1">Lesson-1</option>
                      <option value="Lesson-2">Lesson-2</option>
                      <option value="Lesson-3">Lesson-3</option>
                    </Form.Select>
                  </Form.Group>
                  <Button type="submit" color="success" className="grnext8">
                    Save
                  </Button>
                </Form>
              </Modal.Body>
            </Modal>

            <Stack direction="horizontal" gap={3} className="row56">
              <div className="p-2"></div>
              <div className="p-2 ms-auto"></div>
              <div className="p-2">
                {/* Pagination */}
                <Pagination>
                  {Array.from({
                    length: Math.ceil(filteredData.length / itemsPerPage),
                  }).map((_, index) => (
                    <Pagination.Item
                      key={index}
                      active={index + 1 === currentPage}
                      onClick={() => paginate(index + 1)}
                    >
                      {index + 1}
                    </Pagination.Item>
                  ))}
                </Pagination>
              </div>
            </Stack>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default StudentList;
