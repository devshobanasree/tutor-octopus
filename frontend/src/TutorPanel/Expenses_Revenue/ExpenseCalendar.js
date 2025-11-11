import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Calendar from 'react-calendar';
import moment from 'moment';
import 'react-calendar/dist/Calendar.css';
import './ExpenseMain.css'
import AddTrasaction from './common/AddTrasaction';

const ExpenseCalendar = () => {
  const [showModal, setShowModal] = useState(false);
  const [events, setEvents] = useState([
    { type: "expense", price: 100, date: new Date(2024, 5, 4) },
    { type: "income", price: 1000, date: new Date(2024, 5, 7) },
    { type: "expense", price: 100, date: new Date(2024, 5, 6) },
  ]);
  const [newEvent, setNewEvent] = useState({ date: new Date(), type: '', price: '' });

  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };

  const handleSaveEvent = () => {
    const { date, type, price } = newEvent;
    if (date && type && price) {
      const newEventObj = { type, price, date };
      setEvents([...events, newEventObj]);
      setNewEvent({ date: new Date(), type: '', price: '' });
      handleCloseModal();
    }
  };

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const event = events.find(event => moment(event.date).isSame(date, 'day'));
      return event ? <p style={{ color: event.type === 'income' ? 'green' : 'red' }}>{event.price}</p> : null;
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <Calendar
            value={newEvent.date}
            onChange={(date) => setNewEvent({ ...newEvent, date })}
            tileContent={tileContent}
            className="react-calendar"
            
          />
        </div>
      </div>
      <AddTrasaction/>
    </div>
  );
};

export default ExpenseCalendar;
