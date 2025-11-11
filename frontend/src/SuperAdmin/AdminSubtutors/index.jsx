import React, { useEffect, useState } from 'react';
import { Table, Container, Row, Col, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom'; // Import useNavigate
import axios from 'axios'; // Use this if fetching from an API
import { HttpClient } from '../../server/client/http';

const AdminSubTutorList = () => {
  const [subTutors, setSubTutors] = useState([]);
  const instituteName = "Bright Minds Academy";
  const navigate = useNavigate(); // Initialize navigate
  const location=useLocation();

  const getTutorsList=async()=>{
    debugger
    const response=await HttpClient.get('/superadmin/instituteList',{
        offset:1,
        managedBy:location.pathname.split('/').pop(),
        search:""

    })
    if(response?.status===200){
        setSubTutors(response?.data?.data)
    }
  }

  useEffect(() => {
    getTutorsList();
  }, []);

  return (
    <Container className="mt-4">
      {/* Back Button */}
      <Row>
        <Col>
          <Button variant="secondary" onClick={() => navigate(-1)} className="mb-3">
            Back
          </Button>
        </Col>
      </Row>

      {/* Institute Name Section */}
      <Row className="mb-3">
        <Col>
          <h1 className="text-center text-primary">{instituteName}</h1>
          <hr />
        </Col>
      </Row>

      {/* Sub-Tutor List Section */}
      <Row>
        <Col>
          <Table striped bordered hover responsive className="table-sm">
            <thead className="thead-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Batch Name</th>
                <th>Subjects</th>
                <th>Class</th>
              </tr>
            </thead>
            <tbody>
              {subTutors.map((tutor, index) => (
                <tr key={tutor.id}>
                  <td>{index + 1}</td>
                  <td>{tutor?.firstName}{" "}{tutor.lastName}</td>
                  <td>{tutor?.email}</td>
                  <td>{tutor?.batchDetails[0].batchname}</td>
                  <td>{tutor?.batchDetails[0].subject.join(', ')}</td>
                  <td>{tutor?.batchDetails[0].class}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminSubTutorList;
