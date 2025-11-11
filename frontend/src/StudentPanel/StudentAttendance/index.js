import React, { useState, useEffect, useRef } from "react";
import { Table, Card, Dropdown } from "react-bootstrap";
import { Pie } from "react-chartjs-2";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { HttpClient } from "../../server/client/http";

ChartJS.register(ArcElement, Tooltip, Legend);

const StudentAttendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("All");
  const [summary, setSummary] = useState({ present: 0, absent: 0, notTaken: 0 });
  const chartRef = useRef(null); // Reference for the Chart instance

  useEffect(() => {
    const fetchData = async () => {
      const response = await HttpClient.get("/student/read/AttendenceRecord");
      if (response.status === 200) {
        setAttendanceData(response?.data?.data);
        calculateSummary(response?.data?.data);
      }
    };

    fetchData();

    return () => {
      // Ensure chart is destroyed properly
      if (chartRef.current) {
        chartRef.current.destroy?.();
      }
    };
  }, []);

  const calculateSummary = (data) => {
    let present = 0,
      absent = 0,
      notTaken = 0;
    data?.forEach((item) => {
      if (item.status === true) present++;
      else if (item.status === false) absent++;
      else notTaken++;
    });
    setSummary({ present, absent, notTaken });
  };

  const chartData = {
    labels: ["Present", "Absent", "Holidays"],
    datasets: [
      {
        data: [summary.present, summary.absent, summary.notTaken],
        backgroundColor: ["#28a745", "#dc3545", "#ffc107"],
      },
    ],
  };

  const months = ["All", "January", "February", "March"];
  const handleMonthChange = (month) => setSelectedMonth(month);

  const filteredData =
    selectedMonth === "All"
      ? attendanceData
      : attendanceData.filter(
          (d) =>
            new Date(d.date).toLocaleString("default", { month: "long" }) ===
            selectedMonth
        );

  return (
    <div className="container mt-4">
      {/* Summary Cards */}
      <div className="row">
        {[
          { title: "Present Days", count: summary.present, color: "light", textColor: "success" },
          { title: "Absent Days", count: summary.absent, color: "light", textColor: "danger" },
          { title: "Holiday Days", count: summary.notTaken, color: "light", textColor: "warning" },
        ].map((item, index) => (
          <div className="col-md-4 col-sm-6 col-12 mb-3" key={index}>
            <Card className={`border-0 shadow-sm rounded-3 bg-${item.color}`}>
              <Card.Body className="text-center">
                <Card.Title className={`text-${item.textColor} fw-bold`}>{item.title}</Card.Title>
                <h2 className={`text-${item.textColor} fw-bold`}>{item.count}</h2>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      {/* Chart & Table Section */}
      <div className="row">
        <div className="col-md-6">
          <Card className="mb-3 shadow-sm bg-light">
            <Card.Body>
              <Pie ref={chartRef} data={chartData} />
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-6">
          <Card className="mb-3 bg-light">
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <h5>Attendance Records</h5>
                <Dropdown>
                  <Dropdown.Toggle variant="primary">{selectedMonth}</Dropdown.Toggle>
                  <Dropdown.Menu>
                    {months.map((month, index) => (
                      <Dropdown.Item key={index} onClick={() => handleMonthChange(month)}>
                        {month}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
              </div>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.date}</td>
                      <td className={item.status ? "text-success" : item.status === false ? "text-danger" : "text-warning"}>{item?.status?"Present":"Absent"}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
