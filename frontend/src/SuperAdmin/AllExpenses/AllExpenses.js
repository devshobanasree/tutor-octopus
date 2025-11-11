import React, { useState } from "react";

import {
  Button,
  Card,
  Col,
  Container,
  Form,
  Row,
  Stack,
} from "react-bootstrap";
import MobilemenuNavbaradmin from "../SideNavbaradmin/MobilemenuNavbaradmin";
import Sidenavbaradmin from "../SideNavbaradmin/Sidenavbaradmin";
import TopBaradmin from "../SideNavbaradmin/TopBaradmin";
import Chart from "react-apexcharts";
const AllExpenses = () => {
  const [revenue, setRevenue] = useState([
    {
      name: "Income",
      data: [0, 400, 67, 987, 345, 456, 87, 321, 45, 569, 76, 890],
    },
    {
      name: "Total",
      data: [0, 405, 267, 97, 45, 156, 87, 200],
    },
    {
      name: "Batch Revenue",
      data: [0, 1000, 117, 69, 1321, 1845, 469, 306, 500],
    },
    {
      name: " Vehicle",
      data: [0, 345, 117, 697, 13, 1805, 465, 906, 300],
    },
  ]);

  const [option, setOption] = useState({
    title: { text: "Revenue graph" },
    xaxis: {
      title: { text: "" },
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
    },
    yaxis: {
      title: { text: "Revenue" },
    },
  });
  return (
    <div>
      <MobilemenuNavbaradmin />
      <div class="container-fluid">
        <div class="row">
          <nav class="col-md-3 d-none d-md-block bg-light sidebar">
            <Sidenavbaradmin />
          </nav>
          <main role="main" class="col-md-8 col-lg-9 sidebar5">
            <TopBaradmin />
            <div class="dashboard-header px-md-4" style={{ overflow: "auto" }}>
              <div className="container my-4">
                <div className="row g-4">
                  <div className="col-sm-6 col-md-3">
                    <div
                      style={{ background: "#FFD5CF" }}
                      className="p-3 text-center"
                    >
                      <p>Batch Revenue</p>
                      <h4>280k</h4>
                    </div>
                  </div>
                  <div className="col-sm-6 col-md-3">
                    <div
                      style={{ background: "#CFFFD1" }}
                      className="p-3 text-center"
                    >
                      <p>Batch Revenue</p>
                      <h4>280k</h4>
                    </div>
                  </div>
                  <div className="col-sm-6 col-md-3">
                    <div
                      style={{ background: "#A2B4FC" }}
                      className="p-3 text-center"
                    >
                      <p>Batch Revenue</p>
                      <h4>280k</h4>
                    </div>
                  </div>
                  <div className="col-sm-6 col-md-3">
                    <div
                      style={{ background: "#FFDF7D" }}
                      className="p-3 text-center"
                    >
                      <p>Batch Revenue</p>
                      <h4>280k</h4>
                    </div>
                  </div>
                </div>
              </div>

                <Card className="cardevent ">
                  <Container>
                    <Chart
                      type="line"
                      width={950}
                      height={550}
                      series={revenue}
                      options={option}
                    ></Chart>
                  </Container>
                </Card>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AllExpenses;
