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
import { CiSearch } from "react-icons/ci";

const Settings = () => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);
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

              <Stack direction="horizontal" gap={3}>
                <div
                  className="p-1 d-flex align-items-center border"
                  style={{
                    borderRadius: "4px",
                    boxShadow: isFocused
                      ? "0 0 8px rgba(0, 123, 255, 0.5)"
                      : "none",
                    borderColor: isFocused ? "#007bff" : "#ced4da",
                    transition: "box-shadow 0.3s ease",
                  }}
                >
                  <CiSearch
                    style={{ fontSize: "1.5rem", marginRight: "8px" }}
                  />
                  <Form.Control
                    type="search"
                    style={{ border: "none" }}
                    placeholder="Search Student"
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
                <div className="p-2 ms-auto"></div>
                <div className="p-2">
                  <Button>+ New Student</Button>{" "}
                  {/* Changed to New Tutor for context */}
                </div>
              </Stack>
              <div className="">
                <Card className="cardevent mjj p-2 ">
                  <Row>
                    <Col>
                      <Form>
                        <Row>
                          <Col>
                            <Form.Group
                              className="mb-3"
                              controlId="formBasicPassword"
                            >
                              <Form.Label>First Name</Form.Label>
                              <Form.Control type="text" placeholder="pooja" />
                            </Form.Group>
                          </Col>
                          <Col>
                            <Form.Group
                              className="mb-3"
                              controlId="formBasicPassword"
                            >
                              <Form.Label>Last Name</Form.Label>
                              <Form.Control type="text" placeholder="Sharma" />
                            </Form.Group>
                          </Col>
                        </Row>
                        <Form.Group
                          className="mb-3"
                          controlId="exampleForm.ControlTextarea1"
                        >
                          <Form.Label>Bio</Form.Label>
                          <Form.Control as="textarea" rows={3} />
                        </Form.Group>

                        <Form.Group
                          className="mb-3"
                          controlId="formBasicPassword"
                        >
                          <Form.Label>E-mail Address</Form.Label>
                          <Form.Control
                            type="email"
                            placeholder="E-mail Address"
                          />
                        </Form.Group>
                        <Button variant="primary btn-26" type="submit">
                          Change Email
                        </Button>
                      </Form>

                      <Form>
                        <Form.Group
                          className="mb-3 my-5"
                          controlId="formBasicPassword"
                        >
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="Password"
                          />
                        </Form.Group>
                        <Button variant="primary btn-26" type="submit">
                          Change Password
                        </Button>
                      </Form>
                    </Col>
                    <Col sm={5}>
                      <Form>
                        <Form.Group
                          controlId="formBasicPassword"
                        >
                          <Form.Label>Website</Form.Label>
                          <Form.Control type="text" placeholder="Website" />
                        </Form.Group>
                        <br></br>
                        <Form.Group
                          className="mb-2"
                          controlId="formBasicPassword"
                        >
                          <Form.Label>Social Profile</Form.Label>
                          <Form.Control type="text" placeholder="" />
                        </Form.Group>
                        <Form.Group
                          className="mb-2"
                          controlId="formBasicPassword"
                        >
                        </Form.Group>
                        Account
                        <Button variant="primary btn-26" type="submit">
                          Delete Account
                        </Button>
                      </Form>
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

export default Settings;
