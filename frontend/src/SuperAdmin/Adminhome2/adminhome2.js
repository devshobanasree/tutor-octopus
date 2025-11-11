import "./adminhome2.css";
import { Link, useNavigate } from "react-router-dom";
import { Card, Stack } from "react-bootstrap";
import "../../TutorPanel/Dash.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";

import { PiStudentBold } from "react-icons/pi";
import { FaChalkboardTeacher } from "react-icons/fa";
import { BiSolidSchool } from "react-icons/bi";
import { MdEvent } from "react-icons/md";
import MobilemenuNavbaradmin from "../SideNavbaradmin/MobilemenuNavbaradmin";
import Sidenavbaradmin from "../SideNavbaradmin/Sidenavbaradmin";
import TopBaradmin from "../SideNavbaradmin/TopBaradmin";
import { useEffect, useState } from "react";
import axios from "axios";
import { HttpClient } from "../../server/client/http";
import { toast } from "react-toastify";
import BarGraph from "./Bargraph";

const data = [
  { name: "January", projects: 2400, amt: 2400 },
  { name: "February", projects: 1398, amt: 2210 },
  { name: "March", projects: 9800, amt: 2290 },
  { name: "April", projects: 3908, amt: 2000 },
  { name: "May", projects: 4800, amt: 2181 },
  { name: "June", projects: 3800, amt: 2500 },
  { name: "July", projects: 4300, amt: 2100 },
  { name: "August", projects: 4300, amt: 2100 },
  { name: "September", projects: 4300, amt: 2100 },
  { name: "October", projects: 4300, amt: 2100 },
  { name: "November", projects: 4300, amt: 2100 },
  { name: "December", projects: 4300, amt: 2100 },
];



const AdminHom = () => {
  const navigate=useNavigate();
  const [dashboard,setdashboard]=useState();
  const [graphData,setgraphData]=useState();
  const [selectedYear, setSelectedYear] = useState('2023');

  const getDashboardData=async ()=>{
    try {
      const response = await HttpClient.get(`/superadmin/homePage`,{
        year:selectedYear
      });
      setdashboard(response?.data?.data);
      setgraphData(response?.data?.data?.monthlyTutorCount);
     // console.log("Upgrade Successful:", response.data);
    } catch (error) {
      console.error("Error upgrading plan:", error);
      toast.error(error.response.data.message);
      navigate('/Login_Role')
    }
  }
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };
  useEffect(()=>{
    getDashboardData();

},[selectedYear])
  return (
    <div className="dashboard-header px-md-4 ">
      <h4 className="">Welcome to Admin Dashboard</h4>
      <div className="container py-4">
        <div
          className="row g-4"
          style={{
            background: "#fff",
            borderRadius: "1rem",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            padding: "20px",
          }}
        >
          {/* Students */}
          <div className="col-12 col-md-6 col-lg-3">
            <div
              onClick={()=>navigate('/AdminStudent')} 
              className="d-flex flex-column align-items-center text-center p-3 h-100"
              style={{
                background: "#f8f9fa",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                cursor:'pointer'
              }}
            >
              <PiStudentBold className="fs-2 text-primary mb-3" />
              <p className="fw-bold mb-1">Students</p>
              <p className="fs-4 fw-semibold text-secondary">
                {dashboard?.studentCount}
              </p>
            </div>
          </div>

          {/* Tutors */}
          <div className="col-12 col-md-6 col-lg-3">
            <div
               onClick={()=>navigate('/AdminTutors/PrivateTutor')}
              className="d-flex flex-column align-items-center text-center p-3 h-100"
              style={{
                background: "#f8f9fa",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                 cursor:'pointer'
              }}
            >
              <FaChalkboardTeacher className="fs-2 text-warning mb-3" />
              <p className="fw-bold mb-1">Tutors</p>
              <p className="fs-4 fw-semibold text-secondary">
                {dashboard?.tutorCount}
              </p>
            </div>
          </div>

          {/* Institutes */}
          <div className="col-12 col-md-6 col-lg-3">
            <div
              onClick={()=>navigate('/AdminTutors/Institute')}
              className="d-flex flex-column align-items-center text-center p-3 h-100"
              style={{
                background: "#f8f9fa",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                cursor:'pointer'
              }}
            >
              <BiSolidSchool className="fs-2 text-success mb-3" />
              <p className="fw-bold mb-1">Institutes</p>
              <p className="fs-4 fw-semibold text-secondary">
                {dashboard?.instituteCount}
              </p>
            </div>
          </div>

          {/* Events */}
          <div className="col-12 col-md-6 col-lg-3">
            <div
              onClick={()=>navigate('/AdminEvents')}
              className="d-flex flex-column align-items-center text-center p-3 h-100"
              style={{
                background: "#f8f9fa",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                cursor:'pointer'
              }}
            >
              <MdEvent className="fs-2 text-danger mb-3" />
              <p className="fw-bold mb-1">Events</p>
              <p className="fs-4 fw-semibold text-secondary">
                {dashboard?.eventCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-col items-center mb-8">
          <label
            htmlFor="year-select"
            className="text-lg font-medium mr-4 mb-2 sm:mb-0"
          >
            Select Year:
          </label>
          <select
            id="year-select"
            value={selectedYear}
            onChange={handleYearChange}
            className="border border-gray-300 rounded px-4 py-2 text-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
        </div>

        <BarGraph barGraph={graphData} selectedYear={selectedYear} />
      </div>

      <div className="container mt-4">
        <div className="row g-4">
          {[
            {
              title: "Free Tutors",
              count: dashboard?.freeCount,
              color: "text-primary",
            },
            {
              title: "Silver Tutors",
              count: dashboard?.silverCount,
              color: "text-secondary",
            },
            {
              title: "Gold Tutors",
              count: dashboard?.goldCount,
              color: "text-warning",
            },
            {
              title: "Platinum Tutors",
              count: dashboard?.platinumCount,
              color: "text-dark",
            },
          ].map(({ title, count, color, increase }, index) => (
            <div key={index} className="col-sm-6 col-md-3">
              <div className="card shadow-sm border-0 rounded text-center">
                <div className="card-body">
                  <h5 className="card-title mb-3">{title}</h5>
                  <h2 className={color}>{count}</h2>
                  {increase && (
                    <p className="text-success mb-0">{increase} Increased</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
 
};

export default AdminHom;
