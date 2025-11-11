import React from "react";

import { Button, Card, Stack } from "react-bootstrap";
import MobilemenuNavbarStu from "../SideNavbarStudent/MobilemenuNavbarStu";
import SidenavbarStu from "../SideNavbarStudent/SidenavbarStu";
import TopBarStu from "../SideNavbarStudent/TopBarStu";
import "./FeeTransactions.css";

import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
const FeeTransactions = () => {
  return (
    <div>
      {/* <MobilemenuNavbarStu />
            <div class="container-fluid">
                <div class="row">
                    <nav class="col-md-3 d-none d-md-block bg-light sidebar">
                        <SidenavbarStu />
                    </nav>
                    <main role="main" class="col-md-8 col-lg-9 sidebar5">
                        <TopBarStu /> */}
      <div
        className="dashboard-header px-md-4"
        style={{ padding: "0px 0px 70px 0px" }}
      >
        <Card className="addnewcard899bbb">
          <table className="table border">
            <thead>
              <th>Fee Details</th>
              <th>Amount</th>
              <th>Date</th>
            </thead>
            <tbody className="">
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
              <tr>
                <td className="">
                  {" "}
                  Online:<br></br>
                  202020051112800098765288
                </td>
                <td className="">28 May 2023</td>
                <td className="">9500.00</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>

      {/* 
                    </main>
                </div>



            </div> */}
    </div>
  );
};

export default FeeTransactions;
