import React from 'react'
import { Badge, Col, Row } from 'react-bootstrap'

const RevenueCard = (data) => {
  console.log(data)

  return (
    <div>
      <Row className="my-4">
        <Col>
          <h2 className='mx-4'>Expense Tracker</h2>
        </Col>
      </Row>
      <Row className="mb-4 text-center">
        <Col>
          <h4>INCOME</h4>
          <Badge pill variant="success">
          ₹ {data?.data?.income}
          </Badge>
        </Col>
        <Col>
          <h4>EXPENSE</h4>
          <Badge pill variant="danger">
          ₹ {data?.data?.expense}
          </Badge>
        </Col>
        <Col>
          <h4>BALANCE</h4>
          <Badge pill variant="warning">
          ₹ {data?.data?.balance}
          </Badge>
        </Col>
      </Row>
    </div>
  );
}

export default RevenueCard