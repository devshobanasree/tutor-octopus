import React, { useState } from 'react';
import { Form, Button, InputGroup, Row, Col, Card, ListGroup } from 'react-bootstrap';

const BillingTypeManager = ({ billingTypes, setBillingTypes }) => {
  const [newBillingType, setNewBillingType] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const handleAddBillingType = () => {
    if (newBillingType && !billingTypes.some(type => type.billingType === newBillingType)) {
      setBillingTypes([...billingTypes, { billingType: newBillingType, prices: [] }]);
      setNewBillingType('');
    }
  };

  // const handleRemoveBillingType = (index) => {
  //   setBillingTypes(billingTypes.filter((_, i) => i !== index));
  // };

  const handleAddPrice = (index) => {
    const updatedBillingTypes = billingTypes.map((type, i) => {
      if (i === index && newPrice && !type.prices.includes(newPrice)) {
        return { ...type, prices: [...type.prices, newPrice] };
      }
      return type;
    });
    setBillingTypes(updatedBillingTypes);
    setNewPrice('');
  };

  const handleRemovePrice = (typeIndex, priceIndex) => {
    const updatedBillingTypes = billingTypes.map((type, i) => {
      if (i === typeIndex) {
        return { ...type, prices: type.prices.filter((_, j) => j !== priceIndex) };
      }
      return type;
    });
    setBillingTypes(updatedBillingTypes);
  };

  return (
    <div>
       <div className="row gap-3">
      {billingTypes.map((billingType, index) => (
       
         
        <Card style={{width:"30%"}}  className='col-12 col-md-6 col-lg-6 mb-3 ' key={index} >
          <Card.Header>
            <Row className="align-items-center">
              <Col><h5>{billingType.billingType}</h5></Col>
              {/* <Col className="text-end">
                <Button variant="danger" size="sm" onClick={() => handleRemoveBillingType(index)}>Remove</Button>
              </Col> */}
            </Row>
          </Card.Header>
          <Card.Body>
           
            <ListGroup  className="mt-3">
              {billingType.prices.map((price, priceIndex) => (
                <ListGroup.Item key={priceIndex} className="d-flex justify-content-between align-items-center">
                  {price}
                  <Button variant="danger" size="sm" onClick={() => handleRemovePrice(index, priceIndex)}>Remove</Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <Form.Group controlId={`priceInput-${index}`}>
              
              <InputGroup className="mt-3" >
                <Form.Control
                  
                  type="number"
                  placeholder="New Price. Ex-1000,2000"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                />
                <Button variant="primary" onClick={() => handleAddPrice(index)}>Add</Button>
              </InputGroup>
            </Form.Group>
          </Card.Body>
        </Card>
      ))}
       </div>
      <Form.Group controlId="billingTypeInput" className="mt-3">
       
        <InputGroup  style={{width:"300px"}} className='mt-2'  >
        
          <Form.Control
           className='mt-2'
            type="text"
            placeholder="Course Billing Type. Ex-Monthly/weekly/hourly"
            value={newBillingType}
            onChange={(e) => setNewBillingType(e.target.value)}
          />
          <Button className='mt-2' variant="primary" onClick={handleAddBillingType}>Add</Button>
        </InputGroup>
      </Form.Group>
     
    </div>
  );
};

export default BillingTypeManager;
