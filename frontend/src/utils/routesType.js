import homeIcon from "../../src/assets/home.png";
import Student1 from "../../src/assets/Student1.png";
import Attendance from "../../src/assets/Attendance.png";
import Calendar from "../../src/assets/Calendar.png";
import Announcements from "../../src/assets/Announcements.png";
import OnlineMaterial from "../../src/assets/OnlineMaterial.png";
import Expenses from "../../src/assets/Expenses.png";
import Quiz from "../../src/assets/Quiz-1.png";
import ExamFeatures from "../../src/assets/ExamFeatures.png";
import Website from "../../src/assets/Website.png";
import BusinessReport from "../../src/assets/BusinessReport.png";
import addFaculty from "../../src/assets/add-faculty.png";
import teacher from "../../src/assets/teacher_role.png";
import { useSelector } from "react-redux";
import { userData } from "../redux/userSlice";

// import Logout from "../../src/assets/Logout.png";


 
export const TUTOR = [
  {
    name: "Home",
    pathName: "/Home",
    // allowedRoles: [1, 50, 70],
    icon: homeIcon,
  },
  {
    name: "Student",
    pathName: "/Student",
    // allowedRoles: [1, 70],
    icon: Student1  ,
  },
  {
    name: "Attendance",
    pathName: "/Attendance",
    // allowedRoles: [1],
    icon: Attendance,
  },
  {
    name: "Calendar",
    pathName: "/Event_Calendar",
    // allowedRoles: [1, 50, 70],
    icon: Calendar,
    otherPathName: "Event_Calendar_details",
  },
  {
    name: "Announcements",
    pathName: "/Announcements",
    // allowedRoles: [1, 70],   
    icon: Announcements,
    // otherPathName: "post-details",
  },
  {
    name: "Online Material",
    pathName: "/OnlineResources",
    // allowedRoles: [50],
    icon: OnlineMaterial,
    // otherPathName: "post-details",
  },
  {
    name: "Expenses & Revenue",
    pathName: "/Expenses_Revenue",
    // allowedRoles: [1, 50, 70],
    icon: Expenses,
  },
  {
    name: "Quiz",
    pathName: "/Quiz",
    // allowedRoles: [1, 50, 70],
    icon: Quiz,
  },
  {
    name: "Exam Features",
    pathName: "/ExamFeatures",
    // allowedRoles: [1, 50, 70],
    icon: ExamFeatures,
  },
  {
    name: "Assignment",
    pathName: "/Assignment",
    // allowedRoles: [1, 50, 70],
     icon: "/img/assignment-logo.png",
  },
  // {
  //   name: "Website",
  //   pathName: "/Website",
  //   // allowedRoles: [1, 50, 70],
  //   icon: Website,
  // },
  // {
  //   name: "Business Report",
  //   pathName: "/Business_Report",
  //   // allowedRoles: [1, 50, 70],
  //   icon: BusinessReport,
  // }, 

];



export const SUBTUTOR = [
  {
    name: "Home",
    pathName: "/Home",
    // allowedRoles: [1, 50, 70],
    icon: homeIcon,
  },
  {
    name: "Attendance",
    pathName: "/Attendance",
    // allowedRoles: [1],
    icon: Attendance,
  },
  {
    name: "Calendar",
    pathName: "/Event_Calendar",
    // allowedRoles: [1, 50, 70],
    icon: Calendar,
    otherPathName: "Event_Calendar_details",
  },
  {
    name: "Announcements",
    pathName: "/Announcements",
    // allowedRoles: [1, 70],   
    icon: Announcements,
    // otherPathName: "post-details",
  },
  {
    name: "Online Material",
    pathName: "/OnlineResources",
    // allowedRoles: [50],
    icon: OnlineMaterial,
    // otherPathName: "post-details",
  },
  {
    name: "Expenses & Revenue",
    pathName: "/Expenses_Revenue",
    // allowedRoles: [1, 50, 70],
    icon: Expenses,
  },
  {
    name: "Quiz",
    pathName: "/Quiz",
    // allowedRoles: [1, 50, 70],
    icon: Quiz,
  },
  {
    name: "Exam Features",
    pathName: "/ExamFeatures",
    // allowedRoles: [1, 50, 70],
    icon: ExamFeatures,
  },
  // {
  //   name: "Website",
  //   pathName: "/Website",
  //   // allowedRoles: [1, 50, 70],
  //   icon: Website,
  // },
  // {
  //   name: "Business Report",
  //   pathName: "/Business_Report",
  //   // allowedRoles: [1, 50, 70],
  //   icon: BusinessReport,
  // }, 

];




export const INSTITUTE_MAIN_OPTIONS = [
  {
    name: "Dashboard",
    icon: "/img/home.png",
    pathName: "/Dashboard_institute",
  },
  {
    name: "Faculty",
    pathName: "/faculty_institute",
    icon: addFaculty,
  },
  {
    name: "Students",
    pathName: "/Student_institute",
    icon: '/img/student_1.png',
   
  },
  {
    name: "Attendance",
    icon: "/img/Attendance.png",
    pathName: "/Attendance_institute",
  },
  {
    name: "Calendar",
    pathName: "/Event_Calendar_institute",
    // allowedRoles: [1, 50, 70],
    icon: Calendar,
    otherPathName: "Event_Calendar_details",
  },
  {
    name: "Announcements",
    pathName: "/Announcements_institute",
    // allowedRoles: [1, 70],   
    icon: Announcements,
    // otherPathName: "post-details",
  },
  {
    name: "Online Material",
    pathName: "/OnlineResources_institute",
    // allowedRoles: [50],
    icon: OnlineMaterial,
    // otherPathName: "post-details",
  },
  {
    name: "Expenses & Revenue",
    pathName: "/Expenses_Revenue_institute",
    // allowedRoles: [1, 50, 70],
    icon: Expenses,
  },
  {
    name: "Quiz",
    pathName: "/Quiz_institute",
    // allowedRoles: [1, 50, 70],
    icon: Quiz,
  },
  {
    name: "Exam Features",
    icon: "/img/ExamFeatures.png",
    pathName: "/ExamFeatures",
  },
  {
    name: "Assignment",
    pathName: "/Assignment",
    // allowedRoles: [1, 50, 70],
    icon: "/img/assignment-logo.png",
  },
  
];



export const ADMIN_MAIN_OPTIONS = [
  {
    name: "home",
    pathName: "/AdminHome",
    icon: "/img/home.png",
  },
  {
    name: "Tutors",
    pathName: "/AdminTutors/PrivateTutor",
    icon: "/img/teacher.png",
  },
  {
    name: "Students",
    pathName: "/AdminStudents",
    icon: '/img/student_1.png',
   
  },
  {
    name: "subscription",
    pathName: "/AdminSubscription",
    icon: '/img/subscriptionLogo.png',
   
  },
  {
    name: "Institutes",
    pathName: "/AdminTutors/Institute",
    icon: '/img/institute.png',
   
  },
  {
    name: "Upcoming Events",
    pathName: "/AdminEvents",
    icon: '/img/Calendar.png',
   
  },
  {
    name: "Invoice & Transaction",
    pathName: "/AdminTransaction",
    icon: '/img/invoce.png',
   
  },
  

  // subscriptionLogo
 
  
];