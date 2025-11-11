import React, { useEffect, useState } from "react";
import { Badge, Card, Col, Container, Row } from "react-bootstrap";
import AddTrasaction from "./common/AddTrasaction";

const ExpenseHome = () => {

  const [transaction, setTransaction] = useState([]);
  const [total, setTotal] = useState({});
  console.log(transaction)
  return (
    <Container>
      {/* Header */}

      {/* Transactions */}
      {transaction.map((transaction, id) => (
        <Row key={id} className="mb-3">
          <Col>
            <Card>
              <Card.Body
                className={
                  transaction.transactionType === "income"
                    ? "bg-success-subtle"
                    : "bg-danger-subtle"
                }
              >
                <Card.Title>{transaction.date}</Card.Title>
                <Row key={id} className="align-items-center mb-2">
                  <Col className="d-flex gap-2" xs={3}>
                    <Badge  className={transaction.transactionType==="income"?'bg bg-success fs-6':'bg bg-danger fs-6'}>
                      {transaction.transactionType === "income" ? "+" : "-"}
                    </Badge>
                    <Badge pill variant="info">
                      {transaction.category}
                    </Badge>
                  </Col>
                  <Col xs={6}>
                    <Card.Text>{transaction.description}</Card.Text>
                  </Col>
                  <Col xs={3} className="text-right">
                    <Badge pill variant="primary">
                      ₹ {transaction.amount}
                    </Badge>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      ))}
      <AddTrasaction
        updateData={(data) => setTransaction(data)}
        updateTotal={(data) => setTotal(data)}
      />
    </Container>
  );
};

export default ExpenseHome;
