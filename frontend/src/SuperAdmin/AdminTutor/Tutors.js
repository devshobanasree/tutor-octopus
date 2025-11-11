import React, { useState, useEffect } from "react";
import { Button, Card, Form, Stack, Modal } from "react-bootstrap";
import MobilemenuNavbaradmin from "../SideNavbaradmin/MobilemenuNavbaradmin";
import Sidenavbaradmin from "../SideNavbaradmin/Sidenavbaradmin";
import TopBaradmin from "../SideNavbaradmin/TopBaradmin";
import axios from "axios";
import { CiSearch } from "react-icons/ci";
import { IdcardOutlined } from "@ant-design/icons";
import { Spinner } from "react-bootstrap";
import { HttpClient } from "../../server/client/http";
import { toast } from "react-toastify";
import { MdBlock, MdDelete, MdEdit, MdList } from "react-icons/md";
import { BiBlock } from "react-icons/bi";
import { useLocation, useNavigate } from "react-router-dom";

// TutorInfo Component to display each tutor's information

let checkupdate=true;
const TutorInfo = (props) => {
  console.log(props,".....props")
   const [loading,setloading]=useState(false);
   const navigate=useNavigate();
  const { firstName, lastName, email, subscriptionType, id, isBlocked,sendMessageToParent,businessType } = props;
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeTutorPlanDetails, setUpgradePlanData] = useState({
    id: "",
    subscriptionType: "",
  });
  const clickToConfirmPlan = async () => {
   // console.log(upgradeTutorPlanDetails);
    try {
      await HttpClient.patch(`/subscription/update`, 
        upgradeTutorPlanDetails
      );
      // You might want to update your state to remove the blocked user or notify the UI
    } catch (error) {
      console.error("Error blocking user:", error);
    }

      setShowUpgradeModal(false);
    /*     upgradeTutorPlan(upgradeTutorPlanDetails)
     */ setUpgradePlanData({ id: "", subscriptionType: "" });
  };

  const blockUser = async (id) => {
    //console.log(id);
    try {
     // debugger;
     setloading(true)
      const response = await HttpClient.patch(
        `/superadmin/block`,
        {id:id}
       
      );
      setloading(false)
      if (response) {
       console.log(response.data);
       sendMessageToParent(response.data);
      // checkupdate=false;
      }
      // You might want to update your state to remove the blocked user or notify the UI
    } catch (error) {
      console.error("Error blocking user:", error);
    } finally {
      setShowBlockModal(false);
    }
  };

  const deleteUser = async (id) => {
    //console.log(id);
    const data={id:id}
    try {
      setloading(true)
      await HttpClient.post(`/superadmin/delete`,
       data
    );
    setloading(true)
      checkupdate=false;
      // You might want to update your state to remove the blocked user or notify the UI
    } catch (error) {
      console.error("Error blocking user:", error);
    } finally {
      setShowDeleteModal(false);
    }
  };

  const handleConfirmBlock = () => {

    blockUser(props.id);
  };

  const handleConfirmDelete = () => {
    console.log("Deleted");
    deleteUser(id);
    setShowDeleteModal(false);
  };

  const selectPlan = (e) => {
    const selectedPlan = e.target.value;
    console.log(selectedPlan);
    console.log("annn", id);
    // Update the subscriptionType while keeping the current _id value intact
    setUpgradePlanData((prevState) => ({
      ...prevState,
      subscriptionType: selectedPlan,
      id: id,
    }));
  };

  const handleCloseUpgradeModal = () => {
    setShowUpgradeModal(false);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
  };

  const handleCloseBlockModal = () => {
    setShowBlockModal(false);
  };

  const clickToDeleteTutor = () => {
    console.log(id);
    setShowDeleteModal(true);
  };
  const clickToBlockTutor = () => {
    setShowBlockModal(true);
   
    //console.log(id);
  };

  const clickToUpgradeTutor = () => {
    setShowUpgradeModal(true);
  };


  return (
    <div
      className="d-flex justify-content-between align-items-center mb-2"
      style={{
        boxShadow: "0px 0px 16px rgba(0, 0, 0, 0.2)", // Shadow on all sides
        padding: "14px",
        borderRadius: "8px",
      }}
    >
      <div className="d-flex align-items-center">
        <h1
          className="d-flex justify-content-center align-items-center"
          style={{
            width: "100px",
            height: "100px",
            marginRight: "15px",
            border: "1px solid #ddd",
            borderRadius: "50%",
          }}
        >{`${firstName?.charAt(0)} ${lastName?.charAt(0)}`}</h1>
        <div>
          <p>
            <strong>Name:</strong> {`${firstName} ${lastName}`}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          <p>
            <strong>Subscription Type:</strong> {subscriptionType}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          <p>
            <strong>BusinessType:</strong> {businessType}
          </p>
          {
            businessType==='Institute' &&
            <button onClick={()=>{

              navigate(`/AdminTutors/${businessType}/${id}`)
            }} 
            className="btn btn-primary mt-2">
            <strong>tutorsList</strong> 
            {/* <MdList/> */}
          </button >
          }
        </div>
      </div>

      <div>
        <div>
          <button
            className="mb-2 btn btn-success"
            onClick={clickToUpgradeTutor}
          >
            <MdEdit height={35} width={35} /> Subscription
          </button>
        </div>

        <button
          style={{ border: "none" }}
          className="mb-2 "
          onClick={() => clickToDeleteTutor(id)}
        >
          <MdDelete style={{ fontSize: "35px" }} className="text-danger" />
        </button>

        <button
          style={{ border: "none" }}
          className="mb-2"
          onClick={clickToBlockTutor}
        >
          {isBlocked ? (
            <img height={35} width={35} src="/img/unblock.svg"></img>
          ) : (
            <img height={35} width={35} src="/img/block.svg"></img>
          )}
        </button>

        <Modal show={showUpgradeModal} onHide={handleCloseUpgradeModal}>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Edit</Modal.Title>{" "}
            {/* Changed title to be more appropriate */}
          </Modal.Header>
          <Modal.Body>
            <p>Please select a plan to upgrade:</p>
            <select
              className="form-select mt-2 mb-2"
              style={{ width: "50%" }}
              onChange={selectPlan}
            >
              {" "}
              {/* Added form-select for styling */}
              <option value="" disabled>
                select plan
              </option>
              <option value="free">Free</option>
              <option value="silver">Silver</option>
              <option value="gold">Gold</option>
              <option value="premium">Premium</option>
            </select>
            <button
              className="btn btn-primary"
              type="button"
              onClick={clickToConfirmPlan}
            >
              Confirm Plan
            </button>
          </Modal.Body>
        </Modal>

        <Modal show={showDeleteModal} onHide={handleCloseDeleteModal}>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Deletion</Modal.Title>
          </Modal.Header>
          <Modal.Body>Are you sure you want to delete this Tutor?</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseDeleteModal}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Yes, Delete
            </Button>
          </Modal.Footer>
        </Modal>

        <Modal show={showBlockModal} onHide={handleCloseBlockModal}>
          <Modal.Header closeButton>
            <Modal.Title>{isBlocked ? "UnBlock" : "Block"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to {isBlocked ? "UnBlock" : "Block"} this
            Teacher?
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseBlockModal}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmBlock}>
              Yes, Block
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
};

const Tutors = () => {
  const location=useLocation();
  let totalPages=1;
  const [tutorData, setTutorData] = useState([]); // State for tutor data
  const [allTutorData, setAllTutorData] = useState([]); // State for tutor data
  const [offset, setOffset] = useState(1);
  const [loading,setloading]=useState(false);
  const [messageFromChild, setMessageFromChild] = useState();
  
  const [error, setError] = useState(null); // State for error handling
  const [tutorSearch, searchTutorName] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  

  

  useEffect(() => {
    const getTutorData = async () => {
      setloading(true)
      try {
        const response = await HttpClient.get(
          `/superadmin/tutor`,
         {offset:offset,
          search:tutorSearch,
          tutorType:location.pathname.split('/').pop()
        }
        );
        totalPages=response?.data?.totalPages;
        setloading(false)
        setTutorData(response?.data?.data);
        setAllTutorData(response?.data?.data);
        setloading(false)
      } catch (err) {
        setError(err.message || "Error fetching tutor data");
      }
    };

    getTutorData();
  }, [offset,messageFromChild,tutorSearch,location]);

  const handleChildMessage = (message) => {
    setMessageFromChild(message); // Update parent state with data from child
};


  const searchTutor = (event) => {
    searchTutorName(event.target.value);
    const filteredTutorList = allTutorData.filter((each) =>
      each.firstName.toLowerCase().includes(event.target.value.toLowerCase()) ||
      each.lastName.toLowerCase().includes(event.target.value.toLowerCase()) ||
      each.email.toLowerCase().includes(event.target.value.toLowerCase())
    );
    
    setTutorData(filteredTutorList);
  };

  const onPreviousPage = () => {
    setOffset((prev) => prev - 1);
  };

  const onNextPage = () => {
    if(totalPages>offset){
      setOffset((prev) => prev + 1);
    }
    else{
      toast.error('no data found furthur')
    }
    
  };

  return (
    <div className="dashboard-header px-md-4">
    <Stack direction="horizontal" gap={3}>
      <div
        className="p-1 d-flex align-items-center border"
        style={{
          borderRadius: "4px",
          boxShadow: isFocused
            ? "0 0 8px rgba(0, 123, 255, 0.5)"
            : "none",
          borderColor: isFocused ? "#007bff" : "#ced4da",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <CiSearch
          style={{ fontSize: "1.5rem", marginRight: "8px" }}
        />
        <Form.Control
          type="search"
          style={{ border: "none" }}
          placeholder="Search Tutor"
          onChange={searchTutor}
          value={tutorSearch}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      <div className="p-2 ms-auto"></div>
     
    </Stack>
    <br />
    {error && <div className="alert alert-danger">{error}</div>}{" "}
    {/* Display error if exists */}
    <div>
      {" "}
      {/* Set a maxHeight for better scroll effect */}
      {tutorData.length > 0 ? ( // Check if there is any tutor data
        tutorData.map((each) => (
          <TutorInfo
           sendMessageToParent={handleChildMessage} 
            key={each.id} // Add a unique key for each component
            id={each._id}
            firstName={each.firstName}
            lastName={each.lastName}
            email={each.email}
            isBlocked={each.isBlocked}
            subscriptionType={each.subscriptionType} // Use 'className' here directly since it's the data field
            businessType={each.businessType}
          />
        ))
      ) : 
      ( <div className="d-flex justify-content-center align-items-center">
       { loading===true?<Spinner/>:<h3>No data found</h3>}
        </div>
      )}
    </div>
    <div className="pagination-button-container d-flex justify-content-center align-items-center mt-4">
      <button
        className="btn btn-primary me-3" // Add spacing between the button and page number
        onClick={onPreviousPage}
        disabled={offset === 1} // Disable button on the first page
      >
        Previous
      </button>
      <p
        className="mb-0 px-3" // Add padding to the number to center it
        style={{
          fontSize: "1.2rem",
          fontWeight: "bold",
        }}
      >
        {offset}
      </p>
      <button
        className="btn btn-primary ms-3" // Add spacing between the button and page number
        onClick={onNextPage}
        disabled={offset === 10} // Disable button if no more data
      >
        Next
      </button>
    </div>
  </div>
   
  );
};

export default Tutors;
