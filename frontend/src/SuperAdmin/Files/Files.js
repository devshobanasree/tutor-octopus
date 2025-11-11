import React from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Row,
  Stack,
} from "react-bootstrap";
import MobilemenuNavbaradmin from "../SideNavbaradmin/MobilemenuNavbaradmin";
import Sidenavbaradmin from "../SideNavbaradmin/Sidenavbaradmin";
import TopBaradmin from "../SideNavbaradmin/TopBaradmin";

const Files = () => {
  return (
    <div>
      <MobilemenuNavbaradmin />
      <div className="container-fluid">
        <div className="row">
          <nav className="col-md-3 d-none d-md-block bg-light sidebar">
            <Sidenavbaradmin />
          </nav>
          <main role="main" className="col-md-8 col-lg-9 sidebar5">
            <TopBaradmin />
            <div className="dashboard-header px-md-4">
              <div className="container-fluid my-4">
                <Card>
                  <Row className="p-3">
                    {/* Column 1 */}
                    <Col xs={12} sm={6} md={6} className="mb-4">
                      <Card className="p-3" style={{ background: "#FFD5CF" }}>
                        <Stack
                          direction="horizontal"
                          gap={2}
                          className="align-items-center"
                        >
                          <img
                            src="./imgs/1b0cf7c16d2cf3112e6f08bb38de2aed.png"
                            width={90}
                            className="img-fluid"
                            alt="Total Tutors"
                          />
                          <div>
                            <h5 className="text-center">Total Tutors</h5>
                            <h3 className="text-center">57</h3>
                          </div>
                        </Stack>
                      </Card>
                      <Card className="p-3 mt-3" style={{ background: "#CFFFD1" }}>
                        <Stack
                          direction="horizontal"
                          gap={2}
                          className="align-items-center"
                        >
                          <img
                            src="./imgs/299a40c5f05008b536c5759548b7863e.png"
                            width={90}
                            className="img-fluid"
                            alt="Active Users"
                          />
                          <div>
                            <h5 className="text-center">Active Users</h5>
                            <h3 className="text-center">77</h3>
                          </div>
                        </Stack>
                      </Card>
                    </Col>

                    {/* Column 2 */}
                    <Col xs={12} sm={6} md={6} className="mb-4">
                      <Card className="p-3" style={{ background: "#A2B4FC" }}>
                        <Stack
                          direction="horizontal"
                          gap={2}
                          className="align-items-center"
                        >
                          <img
                            src="./imgs/8a2924b8ce7fad9b5b0fa696cfb244ee.png"
                            width={90}
                            className="img-fluid"
                            alt="Total Institutes"
                          />
                          <div>
                            <h5 className="text-center">Total Institutes</h5>
                            <h3 className="text-center">22</h3>
                          </div>
                        </Stack>
                      </Card>
                      <Card className="p-3 mt-3" style={{ background: "#FFDF7D" }}>
                        <Stack
                          direction="horizontal"
                          gap={2}
                          className="align-items-center"
                        >
                          <img
                            src="./imgs/stu.png"
                            width={90}
                            className="img-fluid"
                            alt="Total Students"
                          />
                          <div>
                            <h5 className="text-center">Total Students</h5>
                            <h3 className="text-center">222</h3>
                          </div>
                        </Stack>
                      </Card>
                    </Col>

                    {/* Column 3 */}
                    <Col xs={12} sm={12} md={6} className="mb-4">
                      <Card className="text-center p-3">
                        <h4 className="mt-2">Student’s Fee Transactions</h4>
                        <Button className="mt-3">Check here</Button>
                      </Card>
                    </Col>
                  </Row>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Files;
