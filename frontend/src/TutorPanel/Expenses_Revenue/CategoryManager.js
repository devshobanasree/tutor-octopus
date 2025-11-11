import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';

const CategoryManager = ({ categories, setCategories }) => {
  
  const [newCategory, setNewCategory] = useState('');

  const handleAddCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setNewCategory('');
    }
  };

  const handleRemoveCategory = (index) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  return (
    <div>
      <Form.Group controlId="categoryInput" style={{width:"300px"}}>
        <Form.Label>Add Transaction Category</Form.Label>
        <InputGroup>
          <Form.Control
            type="text"
            placeholder=" New Category"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <Button variant="primary" onClick={handleAddCategory}>Add</Button>
        </InputGroup>
      </Form.Group>
      <ul className='mt-2'>
      <div className="row">
      
        {categories.map((category, index) => (
          <li className='col-12 col-md-6 col-lg-4 mb-3 ' key={index}>
            {category} <Button variant="danger" onClick={() => handleRemoveCategory(index)}>Remove</Button>
          </li>
        ))}
        
        </div>
      </ul>
    </div>
  );
};

export default CategoryManager;
