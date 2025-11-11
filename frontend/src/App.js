import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";

// import About from './Components/Features';
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Subscription from "./TutorPanel/Subscription";
import Testings from "./Testings";
import Home from "./TutorPanel/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Student from "./TutorPanel/Student";
import React, { useEffect, useState } from "react";
// import Calendar from './TutorPanel/Calendar';
import AddNewStudent from "./TutorPanel/AddNewStudent";
import OnlineResources from "./TutorPanel/OnlineResources/OnlineResources";
import UploadFiles from "./TutorPanel/UploadFiles";
import BusinessTutor from "./BusinessTutor/BusinessTutor";
import Student_Redirect from "./TutorPanel/Student_Redirect/Student_Redirect";
import Expenses_Revenue from "./TutorPanel/Expenses_Revenue/Expenses_Revenue";
import ExamFeatures from "./TutorPanel/ExamFeatures/ExamFeatures";
import TopBar from "./TutorPanel/SideNavbar/TopBar";
import Landing from "./Components/Landing";
import Quiz from "./TutorPanel/Quiz/Quiz";
import { BrowserRouter } from "react-router-dom";
import Announcements from "./TutorPanel/Announcements/Announcements";
import Website from "./TutorPanel/Announcements/Website";
import Business_Report from "./TutorPanel/Business_Report/Business_Report";
import Event_Calendar from "./TutorPanel/Event_Calendar/Event_Calendar";
import StudentList from "./TutorPanel/StudentList/StudentList";
// import AdminStudent from "./SuperAdmin/AdminStudent";
import TermsofService from "./Components/TermsOfConditions/TermsofService";
import PrivacyPolicy from "./Components/TermsOfConditions/PrivacyPolicy";
import ForgetPassword from "./Components/ForgetPassword/ForgetPassword";
import OTP from "./Components/ForgetPassword/OTP";
import NewPassword from "./Components/ForgetPassword/NewPassword";
import QuizMain from "./TutorPanel/Quiz/QuizMain";
import { Provider } from "react-redux";
import store from "./redux/store";
import LoginRole from "./Components/Login_Signup_Role";
import MeritList from "./TutorPanel/ExamFeatures/MeritList";
import ResultCard from "./TutorPanel/ExamFeatures/ResultCard";
import StudentHome from "./StudentPanel/StudentHome";
import TodaySessions from "./StudentPanel/TodaySessions";
import StudentAssignment from "./StudentPanel/StudentAssignment";
import StudentQuiz from "./StudentPanel/Quiz/StudentQuiz";
import QuizCard from "./StudentPanel/Quiz/QuizCard";
import QuizPlay from "./StudentPanel/Quiz/QuizPlay";
import Courses from "./TuitionPanel/Courses/Courses";
import AddCourses from "./TuitionPanel/Courses/AddCourses";
import Department from "./TuitionPanel/Department/Department";
import Event_Calendar_Student from "./StudentPanel/Event_Calendar/TimeTable";
import TodaySession from "./StudentPanel/TodaySession/TodaySession";
import Attendencelist from "./TutorPanel/StudentList/AttendenceList";
import Layout from "./Components/Layout";
import FeeTransactions from "./StudentPanel/FeeTransactions/FeeTransactions";
import TimeTable from "./StudentPanel/Event_Calendar/TimeTable";
import AddAllFaculties from "./TuitionPanel/Faculties/AddAllFaculties";
import QuizRecord from "./TutorPanel/Quiz/QuizRecord";
import ExamPractice from "./TutorPanel/ExamFeatures/ExamPractice";
import Exam from "./StudentPanel/Exam/Exam";
import Examplay from "./StudentPanel/Exam/Examplay";
import AdminHom from "./SuperAdmin/Adminhome2/adminhome2";
import Settings from "./SuperAdmin/Superadmin/Settings";
import Files from "./SuperAdmin/Files/Files";

import ExpenseMain from "./TutorPanel/Expenses_Revenue/ExpenseMain";
import PdfJs from "@react-pdf-viewer/core";
import ExamRecord from "./TutorPanel/ExamFeatures/ExamRecord";
import ExamRecordTable from "./TutorPanel/ExamFeatures/ExamRecordTable";

// Set the worker path
//PdfJs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PdfJs.version}/pdf.worker.min.js`;
import LayoutTutor from "./Components/LayoutTutor";
import EventCalendar from "./TutorPanel/Event_Calendar/Event_Calendar";
import BusinessReport from "./TutorPanel/Business_Report/Business_Report";
import OnlineResourcesDetail from "./TutorPanel/OnlineResources/OnlineResourcesDetails";
import Event_Calendar_Details from "./TutorPanel/Event_Calendar/Event_Calendar_Details";
import EventCalendarDetails from "./TutorPanel/Event_Calendar/Event_Calendar_Details";
import TimeTableDetals from "./StudentPanel/Event_Calendar/TimeTableDetails";
import AllExpenses from "./SuperAdmin/AllExpenses/AllExpenses";
import AdminStudent from "./SuperAdmin/AdminStudent";
import Tutors from "./SuperAdmin/AdminTutor/Tutors";
import Dashboard from "./TuitionPanel/Dashboard/Dashboard";
import LayoutInstitute from "./Components/LayoutInstitute/LayoutInstitute";
import LiveClassApp from "./StudentPanel/TodaySession/LiveClassApp";
import VerifyEmail from "./Components/verifyEmail";
import PaymentForm from "./Components/payment/payment";
import AdminLogin from "./SuperAdmin/adminlogin";
import LayoutAdmin from "./Components/LayoutAdmin";
import AdminSubscription from "./SuperAdmin/AdminSubscription";
import SubTutor from "./utils/SubTutor";
import AssignmentMain from "./TutorPanel/Assignment";
import AssignmentForm from "./TutorPanel/Assignment/assignment";
import AdminSubTutorList from "./SuperAdmin/AdminSubtutors";
import AdminTransaction from "./SuperAdmin/AdminTransaction/transaction";
import AdminEvents from "./SuperAdmin/AdminEvents";
import StudentAttendance from "./StudentPanel/StudentAttendance";
import AssignmentSubmission from "./TutorPanel/Assignment/submission";
import StudentOnlineMaterial from "./StudentPanel/StudentOnlineMaterial";
// import { requestNotificationPermission, onMessageListener } from "../src/Components/FireBase/firebase";
// import TeacherDashboard from "./Testings3";
// import StudentDashboard from "./Testings2";

// Define components for each route

// const Subscription = () => {
//   return <div>Subscription Page</div>;
// };

function App() {
  const [userData, setUserData] = useState({
    user: "",
    token: "",
    firstName: "",
    lastName: "",
    role: "",
  });

  // Function to receive response data from Login component
  const handleLogin = (data) => {
    setUserData(data);
  };
  // const Tutor_auth_path=['Home','Quiz','Subscription','OnlineResources','Expenses_Revenue','ExamFeatures'];
  // const location=useLocation().pathname;
  // if(Tutor_auth_path.includes(location)){

  // }

  // if(sessionStorage.)


  //firebase configuration
  
  
  
  // useEffect(() => {
  //   // Request Notification Permission & Get Token
  //   requestNotificationPermission().then((token) => {
  //     if (token) {
  //       console.log("User Token:", token);
  //       // Send token to backend for later use
  //       fetch("http://localhost:5000/save-token", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({ token }),
  //       });
  //     }
  //   });

  //   // Listen for Messages
  //   onMessageListener().then((payload) => {
  //     console.log("Foreground Notification:", payload);
  //     alert(payload.notification.title);
  //   });
  // }, []);











  return (
    <Provider store={store}>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            {/* <Route path='/About' element={<About />} /> */}
            <Route path="/Login" element={<Login onLogin={handleLogin} />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/verifyEmail" element={<VerifyEmail />} />
            <Route path="/Login_Role" element={<LoginRole />} />
            {userData && (
              <Route
                path="/Subscription"
                element={
                  <LayoutTutor>
                    <Subscription userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/payment"
                element={
                  <LayoutTutor>
                    <PaymentForm userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Profile"
                element={
                  <LayoutTutor>
                    <Student_Redirect userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {/* {userData && (
              <Route
                path="/Expenses_Revenue"
                element={<Expenses_Revenue userData={userData} />}
              />
            )} */}

            {/* foradminstudentdelete */}
            {userData && (
              <Route
                path="Expenses_Revenue"
                // element={<ExpenseMain userData={userData} />}
                element={
                  <LayoutTutor>
                    <ExpenseMain userData={userData} />
                  </LayoutTutor>
                }
              ></Route>
            )}

            {userData && (
              <Route
                path="ExamFeatures"
                // element={<ExamFeatures userData={userData} />}
                element={
                  <LayoutTutor>
                    <ExamFeatures userData={userData} />
                  </LayoutTutor>
                }
              ></Route>
            )}
            {userData && (
              <Route
                path="/ExamFeatures/result-card/:id"
                element={<ResultCard userData={userData} />}
              />
            )}
            {userData && (
              <Route path="/ExamFeatures/Merit" element={<MeritList />} />
            )}
            {/* {userData && <Route path='/Quiz' element={<Quiz userData={userData} />} />} */}
            {userData && (
              <Route
                path="/Quiz"
                // element={<QuizMain userData={userData} />}
                element={
                  <LayoutTutor>
                    <QuizMain userData={userData} />
                  </LayoutTutor>
                }
              ></Route>
            )}
             {userData && (
              <Route
                path="/Assignment"
                // element={<QuizMain userData={userData} />}
                element={
                  <LayoutTutor>
                    <AssignmentMain userData={userData} />
                  </LayoutTutor>
                }
              ></Route>
            )}
             {userData && (
              <Route
                path="/AssignmentSubmission/:id"
                // element={<QuizMain userData={userData} />}
                element={
                  <LayoutTutor>
                    <AssignmentSubmission userData={userData} />
                  </LayoutTutor>
                }
              ></Route>
            )}
             {userData && (
              <Route
                path="/Assignment/new-assignment"
                // element={<QuizMain userData={userData} />}
                element={
                  <LayoutTutor>
                    <AssignmentForm userData={userData} />
                  </LayoutTutor>
                }
              ></Route>
            )}
            {userData && (
              <Route
                path="/Quiz/:id"
                // element={<Quiz userData={userData} />}
                element={
                  <LayoutTutor>
                    <Quiz userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Quiz/new-quiz"
                // element={<Quiz userData={userData} />}
                element={
                  <LayoutTutor>
                    <Quiz userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/QuizRecord"
                element={<QuizRecord userData={userData} />}
              />
            )}
            {/* Exam Features tutor */}
            {userData && (
              <Route
                path="/ExamFeatures/new/:id"
                // element={<ExamPractice userData={userData} />}

                element={
                  <LayoutTutor>
                    <ExamPractice userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/ExamFeatures/:id"
                element={
                  <LayoutTutor>
                    <ExamPractice userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/ExamRecords/:id"
                element={
                  <LayoutTutor>
                    <ExamRecord userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/ExamRecords/:id"
                element={
                  <LayoutTutor>
                    <ExamRecordTable userData={userData} />
                  </LayoutTutor>
                }
              />
            )}

            {userData && (
              <Route
                path="/Home"
                element={
                  <LayoutTutor role={userData?.role}>
                    <Home userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Announcements"
                // element={<Announcements userData={userData} />}
                element={
                  <LayoutTutor>
                    <Announcements userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Website"
                // element={<Website userData={userData} />}
                element={
                  <LayoutTutor>
                    <Website userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Business_Report"
                // element={<Business_Report userData={userData} />}
                element={
                  <LayoutTutor>
                    {/* <EventCalendar userData={userData} /> */}
                    <BusinessReport userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Event_Calendar"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutTutor>
                    <EventCalendar userData={userData} />
                  </LayoutTutor>
                }
              />
            )}

            {userData && (
              <Route
                path="/Event_Calendar_details/:id"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutTutor>
                    <EventCalendarDetails userData={userData} />
                  </LayoutTutor>
                }
              />
            )}

            {userData && (
              <Route
                path="/Event_Calendar_details/:id"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutTutor>
                    <EventCalendarDetails userData={userData} />
                  </LayoutTutor>
                }
              />
            )}

            {userData && (
              <Route
                path="/Event_Calendar_details/:id"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutTutor>
                    <EventCalendarDetails userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {/* <Route path='/TutorHome'  element={<TutorHome />} /> */}
            {userData && (
              <Route
                path="/Student"
                element={
                  <LayoutTutor role={userData?.role}>
                    <Student userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {/* <Route path='/Calendar' element={<Calendar/>} /> */}
            {userData && (
              <Route
                path="/AddNewStudent"
                element={<AddNewStudent userData={userData} />}
              />
            )}
            {userData && (
              <Route
                path="/OnlineResources"
                // element={<OnlineResources userData={userData} />}
                element={
                  <LayoutTutor>
                    <OnlineResources userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/OnlineResourcesDetails/:id"
                element={
                  <LayoutTutor>
                    <OnlineResourcesDetail />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/Attendance"
                // element={<Attendencelist userData={userData} />}
                element={
                  <LayoutTutor>
                    <Attendencelist userData={userData} />
                  </LayoutTutor>
                }
              />
            )}
            {userData && (
              <Route
                path="/StudentList"
                element={<StudentList userData={userData} />}
              />
            )}
            <Route path="/UploadFiles" element={<UploadFiles />} />
            {<Route path="/TopBar" element={<TopBar />} />}
            {/* <Route path="/Testings1" element={<Testings/>} />
            <Route path="/Testings2" element={<StudentDashboard />} /> */}
            <Route path="/TermsofService" element={<TermsofService />} />
            <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
            <Route path="/ForgetPassword" element={<ForgetPassword />} />
            <Route path="/OTP" element={<OTP />} />
            <Route path="/NewPassword" element={<NewPassword />} />
            {/* <div>
        <topnavbar/>
        <Routes>....</Routes>
        </div> */}
            {/* HERE WE WILL USE ROUTES RELATED TO BUSINESS TUTOR */}
            {/* <Route path="/BusinessTutor" element={<BusinessTutor />} /> */}
            {userData && (
              <Route
                path="/Dashboard_institute"
                element={
                  <LayoutInstitute>
                    <Dashboard userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/LiveClassApp"
                element={
                  <LayoutInstitute>
                    <LiveClassApp userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/faculty_institute"
                element={
                  <LayoutInstitute>
                    <AddAllFaculties userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/Student_institute"
                element={
                  <LayoutInstitute>
                    <Student userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}
            {userData && (
              <Route
                path="/Attendance_institute"
                // element={<Attendencelist userData={userData} />}
                element={
                  <LayoutInstitute>
                    <Attendencelist userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/Event_Calendar_institute"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutInstitute>
                    <EventCalendar userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/announcement_institute"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutInstitute>
                    <Announcements userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/OnlineResources_institute"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutInstitute>
                    <OnlineResources userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/Expenses_Revenue_institute"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutInstitute>
                    <ExpenseMain userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/Announcements_institute"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutInstitute>
                    <Announcements userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {userData && (
              <Route
                path="/Quiz_institute"
                // element={<Event_Calendar userData={userData} />}
                element={
                  <LayoutInstitute>
                    <QuizMain userData={userData} />
                  </LayoutInstitute>
                }
              />
            )}

            {/* HERE WE WILL USE ROUTES RELATED TO STUDENT-DASHBOARD */}

            <Route
              path="/Student/Home"
              element={
                //use the layout here.
                <Layout>
                  <StudentHome />
                </Layout>
              }
            />

            <Route
              path="/student/today-sessions"
              element={
                <Layout>
                  <TodaySession />
                </Layout>
              }
            />
            <Route
              path="/student/fee-transactions"
              element={
                <Layout>
                  <FeeTransactions />
                </Layout>
              }
            />
            <Route
              path="/student/timetable"
              element={
                <Layout>
                  <TimeTable />
                </Layout>
              }
            />
            <Route
              path="/student/timetable-details/:id"
              element={
                <Layout>
                  <TimeTableDetals />
                </Layout>
              }
            />
            {/* <Route
              path="/student/student-attendance"
              element={<Attendance />}
            /> */}
            <Route
              path="/student/student-exam"
              element={
                <Layout>
                  <Exam />
                </Layout>
              }
            />
            <Route
              path="/student/student-exam/:id"
              element={
                <Layout>
                  <Examplay />
                </Layout>
              }
            />
            <Route
              path="/student/student-quiz"
              element={
                <Layout>
                  <StudentQuiz />
                </Layout>
              }
            />
             <Route
              path="/student/assignment"
              element={
                <Layout>
                  <AssignmentMain />
                </Layout>
              }
            />

            <Route
              path="/student/student-resource"
              element={
                <Layout>
                  <OnlineResources />
                </Layout>
              }
            />
            <Route
              path="/student/student-quizcard"
              element={
                <Layout>
                  <QuizCard />
                </Layout>
              }
            />
            <Route
              path="/student/:id"
              element={
                <Layout>
                  <QuizPlay userData={userData} />
                </Layout>
              }
            />
            {/* my name is pankaj */}
            <Route
              path="/student/student-announcement"
              element={
                <Layout>
                  <StudentAssignment userData={userData} />
                </Layout>
              }
            />
             <Route
              path="/student/student-attendance"
              element={
                <Layout>
                  <StudentAttendance userData={userData} />
                </Layout>
              }
            />
             <Route
              path="/student/online-resources"
              element={
                <Layout>
                  <StudentOnlineMaterial userData={userData} />
                </Layout>
              }
            />

{/* /student/online-resources */}
            <Route
              path="/student/subscription"
              // element={<Event_Calendar_Student />}
              element={
                <Layout>
                  <Event_Calendar_Student userData={userData} />
                </Layout>
              }
            />

            <Route
              path="/addstudent/:batch/:token"
              element={<AddNewStudent userData={userData} />}
            />

            {/* This is super-admin part */}
            <Route path="/adminLogin" element={<AdminLogin />} />
            <Route
              path="/AdminHome"
              element={
                <LayoutAdmin>
                  <AdminHom />
                </LayoutAdmin>
              }
            />

            <Route
              path="/AdminStudents"
              // element={<ExpenseMain userData={userData} />}
              element={
                <LayoutAdmin>
                  <AdminStudent userData={userData} />
                </LayoutAdmin>
              }
            />

            <Route path="/AllExpenses" element={<AllExpenses />} />
            <Route path="/Settings" element={<Settings />} />
            <Route path="/Files" element={<Files />} />
            <Route
              path="/AdminTutors"
              element={
                <LayoutAdmin>
                  <Tutors />
                </LayoutAdmin>
              }
            />
             <Route
              path="/AdminTutors/:id"
              element={
                <LayoutAdmin>
                  <Tutors />
                </LayoutAdmin>
              }
            />
             <Route
              path="/AdminInstituteList"
              element={
                <LayoutAdmin>
                  <Tutors />
                </LayoutAdmin>
              }
            />
           
            <Route
              path="/AdminTutors/Institute/:id"
              element={
                <LayoutAdmin>
                  <AdminSubTutorList />
                </LayoutAdmin>
              }
            />
            <Route
              path="/AdminStudent"
              element={
                <LayoutAdmin>
                  <AdminStudent />
                </LayoutAdmin>
              }
            />
            <Route
              path="/AdminSubscription"
              element={
                <LayoutAdmin>
                  <AdminSubscription />
                </LayoutAdmin>
              }
            />
            <Route
              path="/AdminTransaction"
              element={
                <LayoutAdmin>
                  <AdminTransaction/>
                </LayoutAdmin>
              }
            />
             <Route
              path="/AdminEvents"
              element={
                <LayoutAdmin>
                  <AdminEvents/>
                </LayoutAdmin>
              }
            />


            
          </Routes>
        </BrowserRouter>
        <ToastContainer />
      </div>
    </Provider>
  );
}

export default App;
