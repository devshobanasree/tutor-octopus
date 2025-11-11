import React from "react";
import "../styles/PricingCard.css";
import { Col, Modal, Row } from "react-bootstrap";
import { useState } from "react";
import axios from "axios";  // Import Axios
import { updateSubscription } from "../apicalls/Subscription.js";
import { useNavigate } from "react-router-dom";
import PaymentForm from "./payment/payment.jsx";
import { HttpClient } from "../server/client/http.jsx";
import { toast } from "react-toastify";



const PricingCard = ({ img, price,users,sendUp,color,value,description,metadata,id }) => {
  const navigate=useNavigate();
  const [modalopen,setModalOpen]=useState(false);

  // Function to handle plan selection and make an API call
  const handlePlanSelection = async (e) => {
     const selectedPlan = e.target.value;
     console.log(selectedPlan,".....uu")
  //   console.log("Plan selected:", selectedPlan);
  //   sessionStorage.setItem("subscriptionType", selectedPlan);
  //   const response=await updateSubscription({
  //     subscriptionType:selectedPlan,
  //     id:sessionStorage.getItem('userId')})
  // };
   // setModalOpen(true);
  // debugger;
    const response=await HttpClient.post('/stripe/create-checkout-session',{
      subscriptionType:selectedPlan
    })

    if(response?.status===200){
      window.location.href=response?.data?.url
    }
    else{
      toast.error('there is some server error. please try to pay after sometime')
    }
  }
    

  // Retrieve the active plan from sessionStorage
  const activePlan = sessionStorage.getItem("subscriptionType");

  // Determine the button class based on activePlan and value
  const buttonClass =
    activePlan === value ? "card-btn1 active" : "card-btn1 notActive";
  const buttonText = activePlan === value ? "Current" : "Upgrade";

  return (
    <div className="PricingCard">
      <header>
        <button
          className="card-btn border45" // Apply the conditional class
        >
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </button>

        <p className="card-img my-4">
          <img src={img} width={55} alt="Plan Image" />
        </p>
        <h1 className="card-price">{price}</h1>
      </header>

      {/* Features section */}
      <div className="card-features">
        <div className="card-storage border45">
          <p>
            Pay fee in easy (interest-free) instalments. You can choose from
            monthly / quarterly payment options.
          </p>
        </div>

        <div className="card-users-allowed border45">
          {Object.entries(metadata || {}).map(([key, value]) => (
            <Row key={key}>
              <Col sm={6} className="bnbdg">
                <p className="addh">{key}</p> {/* Display the key */}
              </Col>
              <Col sm={6} className="bnbdg">
                <p className="bppp">{value}</p> {/* Display the value */}
              </Col>
            </Row>
          ))}
        </div>

        <hr />
        <button
          className={`${buttonClass}`}
          value={value}
          type="button"
          onClick={handlePlanSelection}
        >
          {buttonText}
        </button>
        {modalopen === true && (
          <Modal show={modalopen} onHide={() => setModalOpen(false)}>
            <Modal.Header closeButton>
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                Complete Your Payment
              </h2>
            </Modal.Header>
            <Modal.Body>
              <PaymentForm />
            </Modal.Body>
            <Modal.Footer>
              {/* <Button variant="secondary" onClick={handleCloseLogout}>
              No
            </Button>
            <Button variant="primary" onClick={handleConfirmLogout}>
              Yes
            </Button> */}
            </Modal.Footer>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default PricingCard;
