import React from "react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import homeIcon from "../../src/assets/home.png";
import Attendance from "../../src/assets/Attendance.png";
import Calendar from "../../src/assets/Calendar.png";
import Announcements from "../../src/assets/Announcements.png";
import OnlineMaterial from "../../src/assets/OnlineMaterial.png";
import Expenses from "../../src/assets/Expenses.png";
import Quiz from "../../src/assets/Quiz-1.png";
import ExamFeatures from "../../src/assets/ExamFeatures.png";
import "../TutorPanel/SideNavbar/Sidenavbar.css";

const SubTutor = () => {
  const location = useLocation();
  const pathname = location.pathname;

  const loginData = useSelector((state) => state?.userData?.userData?.availableModules);

  const SUBTUTOR = [
    {
      name: "Home",
      pathName: "/Home",
      icon: homeIcon,
      status:true
    },
    {
      name: "Attendance",
      pathName: "/Attendance",
      status: loginData?.some((module) => module?.module === "attendance" && module?.status === true),
      icon: Attendance,
    },
    {
      name: "Calendar",
      pathName: "/Event_Calendar",
      status: loginData?.some((module) => module?.module === "calendar/event" && module?.status === true),
      icon: Calendar,
    },
    {
      name: "Announcements",
      pathName: "/Announcements",
      status: loginData?.some((module) => module?.module === "announcement" && module?.status === true),
      icon: Announcements,
    },
    {
      name: "Online Material",
      pathName: "/OnlineResources",
      status: loginData?.some((module) => module?.module === "online resource" && module?.status === true),
      icon: OnlineMaterial,
    },
    {
      name: "Expenses & Revenue",
      pathName: "/Expenses_Revenue",
      status: loginData?.some((module) => module?.module === "Expense & revenue" && module?.status === true),
      icon: Expenses,
    },
    {
      name: "Quiz",
      pathName: "/Quiz",
      status: loginData?.some((module) => module?.module === "quiz" && module?.status === true),
      icon: Quiz,
    },
    {
      name: "Exam Features",
      pathName: "/ExamFeatures",
      status: loginData?.some((module) => module?.module === "exam" && module?.status === true),
      icon: ExamFeatures,
    },
  ];
  console.log(loginData,"...........",SUBTUTOR)

  return (
    <div>
     
        {SUBTUTOR.map((route) => (
          <React.Fragment key={route.pathName}>
            <NavLink
              style={route.status ? { cursor: "pointer" } : { cursor: "not-allowed",color:'grey',textDecoration:'none'}}
              to={route.status ? route.pathName : "#"}
              className={`
                sideNavBlock
                d-flex align-items-center text-decoration-none 
                ${(pathname === route?.pathName || pathname?.includes(route?.otherPathName)) && "active fw-bold"}
              `}
            >
              <img src={route.icon} alt={`${route.name} Icon`} />
              <p>{route.name}</p>
            </NavLink>
          </React.Fragment>
        ))}
    </div>
  );
};

export default SubTutor;
