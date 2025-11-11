import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Dropdown,
  Form,
  Stack,
  Tab,
  Tabs,
} from "react-bootstrap";
import "../OnlineResources/OnlineResources.css";
import "./Quiz.css";
import { useDispatch, useSelector } from "react-redux";


import CommonTable from "../../Components/Common/commonTable";
import Lazyloading from "../../BackendComp/Lazy";
import { HttpClient } from "../../server/client/http";
import { setActiveAssignment, setAssignments } from "../../redux/assignmentSlice";
import { RiDeleteBin5Line, RiEditBoxLine } from "react-icons/ri";
import { BiUpload } from "react-icons/bi";
import uploadImageOnCloudinary from "../../Components/uploadImages2";
import { toast } from "react-toastify";



const AssignmentMain = ({ userData }) => {
  const [counter, setCounter] = useState(1);
  const [selectedQuiz, setSelectedQuiz] = useState("");
  const [updatedQuizState, setUpdatedQuizState] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [recordData, setRecordData] = useState([]);
  const [loading, setloading] = useState(false)

  const date = new Date();
  const [selectedBatch, setSelectedBetch] = useState("");
  const [answerDocument, setanswerDocument] = useState("");
  const formatDate = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;


  const formattedDate = formatDate(date);

  const Assignments = useSelector((state) => {
    return state?.assignment?.data;
  });



  const handleFileChange = async (e) => {
    let url = await uploadImageOnCloudinary(e);
    if (url) {
      setanswerDocument(url);
    }
  }

  const handleSubmitAssignment = async (id) => {
    //debugger
    try {
      if (answerDocument.length) {
        const response = await HttpClient.post('/assignment/submitAssignment', {
          assignmentId: id,
          answerPdf: answerDocument,
        });

        if (response?.status === 200) {
          toast.success(response?.data?.message);
          fetchData();
        }
        console.log(response, ".....uuu");
      } else {
        toast.info('Upload assignment please');
      }
    } catch (err) {
      if (err.response) {
        // Check for specific status codes
        switch (err.response.status) {
          case 404:
            toast.error('Assignment not found (404)');
            break;
          case 500:
            toast.error('Internal Server Error (500)');
            break;
          default:
            toast.error(err.response.data.message || `Error: ${err.response.status}`);
            break;
        }
      } else if (err.request) {
        // Request was made but no response received
        toast.error('No response from server. Please try again later.');
      } else {
        // Other errors
        toast.error(err.message || "An unexpected error occurred");
      }
    }
  };

  const getAllSubmission=async (id)=>{
    navigate(`/AssignmentSubmission/${id}`,{
     state:{assignmentId:id} 
    })

  }



  const dataAssignment = useSelector((state) => {
    return state?.assignment?.data;
  });

  const fetchData = async () => {
    setloading(true)
    // debugger;
    const Assignments = await HttpClient.get('/assignment/read', {
      // userId: sessionStorage.getItem("userId"),
      role: "Teacher",
      //quizType:"Quiz"
    })
    setSelectedQuiz(Assignments?.data)
    console.log(Assignments?.data, ".............59")
    if (Assignments) {
      setloading(false);
    }
    dispatch(setAssignments(Assignments?.data));
  };


  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>

      {/* THIS IS A CREATE-QUIZ TAB */}
      <div class="dashboard-header px-md-4">
        <Tabs
          id="controlled-tab-example"
        // className="mt-4"
        // activeKey={key}
        // onSelect={(k) => setKey(k)}
        >
          <Tab eventKey="home" title="Assignment" style={{ backgroundColor: '#F5EFEF' }}>
            <div>
              <Card className="addnewcard">
                <div className="p-4 mb-1">
                  <div className="w-100 d-flex align-items-center justify-content-end">
                    {
                      (sessionStorage.getItem('role') === 'Teacher' || sessionStorage.getItem('role') === 'Institute') &&
                      <Button
                        className="rounded-sm py-2 px-4 mb-4 d-flex align-items-center"
                        onClick={() => {
                          dispatch(setActiveAssignment({}));
                          navigate("/Assignment/new-assignment");
                        }}
                      >
                        + Add new Assignment
                      </Button>
                    }
                  </div>

                  <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {Assignments?.data?.map((assignment, index) => (
                      <div className="col" key={index}>
                        <div className="card h-100 bg-light shadow-sm border-0 rounded-3">
                          <div className="card-body">
                            <h5 className="card-title fw-bold text-dark">{assignment?.title}</h5>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                              <span className="badge bg-secondary">Deadline: {assignment?.deadLine}</span>
                            </div>
                            <p className="card-text text-muted">{assignment?.description}</p>

                            {
                              (sessionStorage.getItem('role') === 'Teacher' || sessionStorage.getItem('role') === 'Institute') &&
                              <p className="mt-2">
                                <strong>Created For:</strong>{" "}
                                {assignment?.batch?.map((item, idx) => (
                                  <span key={idx} className="badge bg-primary me-1">{item}</span>
                                ))}
                              </p>
                            }

                            <div className="d-flex gap-2">
                            <Button
                              className="btn btn-outline-dark w-100 mt-3 text-white"
                              onClick={() => window.location.href = assignment?.questionDocument}
                            >
                              View Assignment
                            </Button>
                           {
                             (sessionStorage.getItem('role') === 'Teacher' || sessionStorage.getItem('role') === 'Institute') &&
                             <Button
                             className="btn btn-outline-dark w-100 mt-3 text-white"
                             onClick={()=>getAllSubmission(assignment._id)}
                           >
                             Check Submission
                           </Button>
                           }

                            </div>
                          </div>
                          {
                            (sessionStorage.getItem('role') === 'Teacher' || sessionStorage.getItem('role') === 'Institute') ?
                              <div className="card-footer bg-light d-flex justify-content-between">
                                <Button variant="link" className="text-danger">
                                  <RiDeleteBin5Line />
                                </Button>
                                <Button variant="link" className="text-warning">
                                  <RiEditBoxLine />
                                </Button>
                              </div>
                              :

                              <>

                                {
                                  assignment?.attempted ?
                                    <>

                                      <p style={{ width: "200px" }} class="badge bg-success text-white p-2">Status: Submitted</p>


                                    </> :
                                    <>
                                      <input
                                        placeholder="Upload Assignment"
                                        type='file'
                                        accept=".pdf, .doc, .docx"
                                        onChange={(e) => handleFileChange(e)}
                                        required
                                        className="btn btn-outline-primary btn-sm d-flex align-items-center gap-2">
                                      </input>
                                      <center><label className="fw-bold mb-2">upload assignment here!</label></center>

                                      <button
                                        onClick={() => handleSubmitAssignment(assignment?._id)}
                                        className="btn btn-primary">
                                        submit
                                      </button>
                                    </>
                                }
                              </>




                          }
                        </div>
                      </div>
                    ))}
                  </div>


                  {Assignments?.data?.length === 0 && (
                    <div className="text-center fw-bold text-2 fs-2">
                      No Quiz to Show
                    </div>
                  )}
                  {
                    loading === true &&
                    <Lazyloading />

                  }
                </div>
              </Card>
            </div>
          </Tab>
          {/* {
            (sessionStorage.getItem('role') === 'Teacher' || sessionStorage.getItem('role') === 'Institute') &&
            <Tab eventKey="batch" title="Submissions" style={{ backgroundColor: '#F5EFEF' }}>
              <div className=" mt-4">

              </div>
            </Tab>
          } */}
        </Tabs>
      </div>

      {/* THIS IS A QUIZ-RESULT TAB */}

    </div>
  );
};

export default AssignmentMain;
