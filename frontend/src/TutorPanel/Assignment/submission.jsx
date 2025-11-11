import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import { HttpClient } from '../../server/client/http';
import { Table, Card } from "react-bootstrap";

const AssignmentSubmission = () => {
    const location = useLocation();
    const [data,setData]=useState([]);
  const student = location.state.assignmentId; // Receiving the data
  //console.log(student,"......student")

  const getAllSubmission=async()=>{
    const response=await HttpClient.get('assignment/resultAssignment',{
          assignmentId:location.state.assignmentId
        });
        setData(response?.data?.data);
  }


  useEffect(()=>{
    getAllSubmission();
  },[])

  return (
    <div className="container mt-4">
      <Card className="shadow-sm">
        <Card.Body>
          <h4 className="mb-3 text-primary">Student Assignment</h4>
          <Table striped bordered hover responsive className="text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Answer Document</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.id.firstName} {item.id.lastName}</td>
                  <td>{item.id.email}</td>
                  <td>
                    <a
                      href={item.answerdocument}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                    >
                      View Document
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  )
}

export default AssignmentSubmission