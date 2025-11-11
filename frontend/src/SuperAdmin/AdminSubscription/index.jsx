import React, { useEffect, useState } from "react";
import { Container, Row, Col, Table, Form, Button,Card } from "react-bootstrap";

import { BiEdit } from "react-icons/bi";
import { toast } from "react-toastify";
import { HttpClient } from "../../server/client/http";
import { Prev } from "react-bootstrap/esm/PageItem";
import './index.css'

const AdminSubscription = () => {
  const [subscriptions, setSubscriptions] = useState();

  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [currentSubscriptionId, setCurrentSubscriptionId] = useState("");
  const logo=['/img/img-1.png','/img/img-2.png','/img/img-3.png','/img/img-4.png'];
  const [formData, setFormData] = useState({
    quizzes: "",
    students: "",
    documents: "",
    events: "",
    exams: "",
    assignment:"",
    price:"",
    discount:"",
    duration:"",
    whatsappNotification:false,
    emailNotification:false
  });

  const handleEdit = (type,currentId) => {
    setCurrentSubscription(type);
   let currentSubscription=subscriptions.find(item=>item?.name===type);
   setCurrentSubscriptionId(currentId);

  console.log(currentSubscription,".......25")
    setFormData({
      quizzes:currentSubscription?.metadata?.quizzes||0,
      assignment:currentSubscription.metadata.assignment,
      documents:currentSubscription.metadata.documents,
      events:currentSubscription.metadata.events,
      exams:currentSubscription.metadata.exams,
      students:currentSubscription.metadata.students,
      price:currentSubscription.prices[0].unit_amount
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async() => {
    //console.log(formData,".....uu")
    //debugger
    const response=await HttpClient.put(`/subConfig/stripe`,{
      ...formData,productId:currentSubscriptionId
    });
    if(response?.status===200){
      toast.success('updated subscription');
    }
    getSubscriptionData();
    setCurrentSubscription(null);
    

    console.log(response?.data)
  
   
    setFormData({
      quizzes: "",
      students: "",
      documents: "",
      events: "",
      exams: "",
      assignment:"",
      discount:"",
      duration:"",
      whatsappNotification:false,
      emailNotification:false
    });

  
  };

  const getSubscriptionData=async()=>{
    try{
        const response=await HttpClient.get('/subConfig/stripe');
        setSubscriptions(response?.data?.products)

    }catch(err){
        toast.info(err?.message);
    }
  }

  useEffect(()=>{
    getSubscriptionData();

  },[currentSubscription])

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Subscription Configuration</h2>
      <Table className="table table-striped table-hover table-bordered fw-bold text-center align-middle" responsive>
  <thead className="table-dark">
    <tr>
      <th>Logo</th>
      <th>Subscription Type</th>
      <th>Quizzes Allowed</th>
      <th>Students Allowed</th>
      <th>Documents Allowed</th>
      <th>Events Allowed</th>
      <th>Exams Allowed</th>
      <th>Assignments Allowed</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {subscriptions?.map((sub, index) => (
      <tr key={index}>
        <td>
          <img
            src={sub?.images[0]}
            alt={`${sub?.type} Logo`}
            className="rounded-circle border border-secondary"
            style={{ width: "50px", height: "50px", objectFit: "cover" }}
          />
        </td>
        <td>{sub?.name}</td>
        <td>{sub?.metadata?.quizzes}</td>
        <td>{sub?.metadata?.students}</td>
        <td>{sub?.metadata?.documents}</td>
        <td>{sub?.metadata?.events}</td>
        <td>{sub?.metadata?.exams}</td>
        <td>{sub?.metadata?.assignment}</td>
        <td>
          <Button variant="outline-primary" className="btn-sm" onClick={() => handleEdit(sub?.name,sub?.id)}>
            <BiEdit />
          </Button>
        </td>
      </tr>
    ))}
  </tbody>
</Table>


      {currentSubscription !== null && (
        <Card className="mt-4 shadow-sm border-0">
        <Card.Body>
          <h4 className="mb-4 text-primary">Edit Subscription: {formData?.name}</h4>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formQuizzes">
                  <Form.Label className="fw-bold">Quizzes Allowed</Form.Label>
                  <Form.Control
                    type="number"
                    name="quizzes"
                    className="form-control-lg"
                    value={formData?.quizzes}
                    onChange={handleChange}
                    placeholder="Enter number of quizzes"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formStudents">
                  <Form.Label className="fw-bold">Students Allowed</Form.Label>
                  <Form.Control
                    type="number"
                    name="students"
                    className="form-control-lg"
                    value={formData?.students}
                    onChange={handleChange}
                    placeholder="Enter number of students"
                  />
                </Form.Group>
              </Col>
            </Row>
    
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formDocuments">
                  <Form.Label className="fw-bold">Documents Allowed</Form.Label>
                  <Form.Control
                    type="number"
                    name="documents"
                    className="form-control-lg"
                    value={formData?.documents}
                    onChange={handleChange}
                    placeholder="Enter number of documents"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formEvents">
                  <Form.Label className="fw-bold">Events Allowed</Form.Label>
                  <Form.Control
                    type="number"
                    name="events"
                    className="form-control-lg"
                    value={formData?.events}
                    onChange={handleChange}
                    placeholder="Enter number of events"
                  />
                </Form.Group>
              </Col>
            </Row>
    
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formExams">
                  <Form.Label className="fw-bold">Exams Allowed</Form.Label>
                  <Form.Control
                    type="number"
                    name="exams"
                    className="form-control-lg"
                    value={formData?.exams}
                    onChange={handleChange}
                    placeholder="Enter number of exams"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formAssignment">
                  <Form.Label className="fw-bold">Assignments Allowed</Form.Label>
                  <Form.Control
                    type="number"
                    name="assignment"
                    className="form-control-lg"
                    value={formData?.assignment}
                    onChange={handleChange}
                    placeholder="Enter number of assignments"
                  />
                </Form.Group>
              </Col>
            </Row>
    
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formWhatsapp">
                  <Form.Check
                    type="switch"
                    label="Send WhatsApp Notification for Events"
                    name="whatsappNotification"
                    className="fw-bold"
                    checked={formData?.whatsappNotification}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formEmail">
                  <Form.Check
                    type="switch"
                    label="Send Email Notification for Events"
                    name="emailNotification"
                    className="fw-bold"
                    checked={formData?.emailNotification}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>
    
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formPrice">
                  <Form.Label className="fw-bold">Price</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    className="form-control-lg"
                    value={formData?.price}
                    onChange={handleChange}
                    placeholder="Enter amount"
                  />
                </Form.Group>
              </Col>
            </Row>
    
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formDiscount">
                  <Form.Label className="fw-bold">Discount (%)</Form.Label>
                  <Form.Control
                    type="number"
                    name="discount"
                    className="form-control-lg"
                    value={formData?.discount}
                    onChange={handleChange}
                    placeholder="Enter discount percentage"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDuration">
                  <Form.Label className="fw-bold">Duration (Days)</Form.Label>
                  <Form.Control
                    type="number"
                    name="duration"
                    className="form-control-lg"
                    value={formData?.duration}
                    onChange={handleChange}
                    placeholder="Enter duration in days"
                  />
                </Form.Group>
              </Col>
            </Row>
    
            <div className="d-flex gap-2 mt-4">
              <Button 
              style={{width:"200px"}}
               className="btn btn-success"  
               onClick={handleSave}>
                Save Changes
              </Button>
              <Button
                style={{width:"100px"}}
                className="btn btn-danger"
                onClick={() => setCurrentSubscription(null)}
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
      )}
    </Container>
  );
};

export default AdminSubscription;
