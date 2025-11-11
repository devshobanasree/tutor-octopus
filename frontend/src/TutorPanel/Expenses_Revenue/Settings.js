import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import CategoryManager from './CategoryManager';
import BillingTypeManager from './BillingManager';
import { toast } from 'react-toastify';


const Settings = () => {
  const [currency, setCurrency] = useState('USD');
  //const [categories, setCategories] = useState([]);
  const [billingTypes, setBillingTypes] = useState( localStorage.getItem('billingTypes')?
  
  Array.from(new Set(JSON.parse(localStorage.getItem('billingTypes')))):[]);
  const [categories, setCategories] = useState( localStorage.getItem('TransactionCategory')?
  
  Array.from(new Set(JSON.parse(localStorage.getItem('TransactionCategory')))):[]);

  const handleSaveData = () => {
    const finalData = billingTypes;
    console.log('Final Billing Data:', finalData);
    console.log('Categories:', categories);
    localStorage.setItem('billingTypes',JSON.stringify(billingTypes))
    localStorage.setItem('TransactionCategory',JSON.stringify(categories))
    toast.success("saved data successfully");
  };

  return (
    <Container className='ms-4'>
      <Form>
        <Form.Group controlId="currencySelect">
          <Form.Label>Select Currency Type</Form.Label>
          <Form.Select style={{width:"300px"}} as="select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="INR">INR</option>
            {/* Add more currencies as needed */}
          </Form.Select>
        </Form.Group>

        <CategoryManager categories={categories} setCategories={setCategories} />
        <BillingTypeManager billingTypes={billingTypes} setBillingTypes={setBillingTypes} />

        <Button  className='mt-2' variant="success" onClick={handleSaveData}>Save Data</Button>
      </Form>
    </Container>
  );
};

export default Settings;
