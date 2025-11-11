import React, { useState } from 'react';
import { Form, Button, ListGroup } from 'react-bootstrap';

const AddRemoveList = ({ items, setItems, itemType }) => {
  const [newItem, setNewItem] = useState("");

  const handleAddItem = () => {
    if (newItem.trim() !== "") {
      setItems([...items, newItem]);
      setNewItem("");
    }
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <Form.Group controlId={`${itemType.toLowerCase()}List`}>
      <Form.Label className='mt-'>{itemType}</Form.Label>
      <ListGroup>
        {items.map((item, index) => (
          <ListGroup.Item key={index} style={{width:"400px"}}>
            {item}
            <Button
              variant="danger"
              size="sm"
              onClick={() => handleRemoveItem(index)}
              style={{ float: 'right' }}
            >
              Remove
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
      <Form.Control
        style={{width:"400px"}}
        required
        className='mt-2'
        type="text"
        placeholder={`New ${itemType}`}
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <Button className='mt-2' variant="primary" onClick={handleAddItem}>
        Add {itemType}
      </Button>
    </Form.Group>
  );
};

export default AddRemoveList;
