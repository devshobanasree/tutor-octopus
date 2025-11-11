import React, { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import moment from "moment";
import DateToString from "../../../Components/Common/DateToString";
import {
  CreateTrasaction,
  ReadTrasaction,
} from "../../../apicalls/Transaction";
import { useDispatch } from "react-redux";
import { updateTransaction } from "../../../redux/transactionslice";
import { useSelector } from "react-redux";

const AddTrasaction = ({ updateData,updateTotal }) => {
  const dispatch = useDispatch();
  const [events, setEvents] = useState([
    { type: "expense", amount: 100, date: new Date(2024, 5, 4) },
    { type: "income", amount: 1000, date: new Date(2024, 5, 7) },
    { type: "expense", amount: 100, date: new Date(2024, 5, 6) },
  ]);
  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => {
    setShowModal(false);
    setNewEvent({});
  };
  const handleShowModal = () => setShowModal(true);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };
  const [newEvent, setNewEvent] = useState({
    date: new Date(),
    type: "",
    amount: "",
    description: "",
    category: "",
  });

  const [transactionOptions, setTransactionOptions] = useState([]);




  const handleSaveEvent = async () => {
    const { date, type, amount, category, description } = newEvent;
    if (date && type && amount && description && category) {
      const payload = {
        transactionType: type,
        amount,
        date: DateToString(date),
        description,
        category,
        teacherId: sessionStorage.getItem("userId"),
      };
      const newTransaction = await CreateTrasaction(payload);
      if (newTransaction) {
        const Transactions = await ReadTrasaction({
          teacherId: sessionStorage.getItem("userId"),
        });
        updateData(Transactions.data);
        updateTotal(Transactions.total);
        
        dispatch(updateTransaction(newTransaction));
        setNewEvent({});
      }

      // setEvents([...events, newEventObj]);
      // setNewEvent({ date: new Date(), type: '', amount: '',description:'',category:'' });

      handleCloseModal();
    }
  };

  const transactionFromRedux = useSelector((state) => {
    return state.transaction.data;
  });

  useEffect(() => {
    if (transactionFromRedux && updateData) {
      updateData(transactionFromRedux);
      
    }
  }, [transactionFromRedux]);




  useEffect(() => {
    // Fetch transaction options from localStorage or some other source
    const storedTransactionCategory = localStorage.getItem('TransactionCategory');
    if (storedTransactionCategory) {
      // Assuming storedTransactionCategory is a JSON stringified array
      setTransactionOptions(JSON.parse(storedTransactionCategory));
    } else {
      // Handle the case where there is no data in localStorage
      console.log('No transaction category found in localStorage');
      setTransactionOptions([]); // or some default options
    }
  }, []);

  return (
    <div>
      <div className=" d-flex justify-content-center">
        <Button variant="primary" onClick={handleShowModal}>
          + Add Transaction
        </Button>
      </div>
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add Transaction</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formDate">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                name="date"
                value={moment(newEvent.date).format("YYYY-MM-DD")}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group controlId="formType">
              <Form.Label>Type</Form.Label>
              <Form.Control
                as="select"
                name="type"
                value={newEvent.type}
                onChange={handleInputChange}
              >
                <option value="">Select type</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </Form.Control>
            </Form.Group>
            <Form.Group controlId="formamount">
              <Form.Label>amount</Form.Label>
              <Form.Control
                type="number"
                name="amount"
                value={newEvent.amount}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group controlId="formCategory">
              <Form.Label>category</Form.Label>
              <Form.Select
                name="category"
                value={newEvent.category}
                onChange={handleInputChange}
              >
                <option value="">Select a category</option>
                {transactionOptions.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group controlId="formDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                name="description"
                value={newEvent.description}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={(e) => handleSaveEvent(e)}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AddTrasaction;
