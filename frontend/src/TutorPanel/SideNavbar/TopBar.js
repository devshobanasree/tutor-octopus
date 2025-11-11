import React, { useEffect, useState } from "react";
import { Button, Container, Form, Modal, Navbar } from "react-bootstrap";
import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import "./Topbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { deleteQuiz } from "../../apicalls/Questions";
import { toast } from "react-toastify";
import ConfirmationModal from "../../Components/ConfirmationModal";
import { useSelector } from "react-redux";
import { quizesData } from "../../redux/quizslice";
import { HeadingName } from "../../utils/constants.utils";
import { HttpClient } from "../../server/client/http";
// import Top from './Top'
// import Home from '../Home'

const TopBar = ({ userData }) => {
  // console.log(sessionStorage.getItem('firstName').charAt[0])
  const role = sessionStorage.getItem("role");

  // const location=useLocation().pathname;
  let profilename =
    sessionStorage.getItem("firstName").charAt(0) +
    sessionStorage.getItem("lastName").charAt(0);

  //PANKAJ--->PAN---(0,3)
  const navigate = useNavigate();

  // useEffect(()=>{
  //   if(!sessionStorage.getItem('token')){
  //     alert('YOU ARE NOT LOGGED IN! KINDLY LOGIN! CLICK OK BUTTON 2 TIMES');
  //     console.log("check")
  //     navigate('/Login')
  //     console.log("check")

  //   }

  // },[])

  const location = useLocation();
  const userId = sessionStorage.getItem("userId");
  const [showModal, setShowModal] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [notificationModel,setNotificationModel]=useState(false);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [inviteLink,setInviteLink]=useState('');
 // const inviteLink = "http://localhost:3000/addstudent/your-token-here";
  const data = useSelector(quizesData);

  const handleDeleteClick = async () => {
    const quizId = location.pathname.split("/")[2];
    const payload = { userId, quizId };
    console.log(payload);
    const response = await deleteQuiz(payload);
    console.log(response);
    if (response.success === true) {
      toast.success(response.message);
      navigate("/Quiz"); //CHECK WHY THIS IS NOT WORKING
    } else {
      toast.info(response.message);
      setShowModal(true);
    }
  };

  const handleModalClick = async (value) => {
    if (value === "yes") {
      const quizId = location.pathname.split("/")[2];
      const payload = { userId, quizId };
      console.log(payload);
      const response = await deleteQuiz(payload);
      console.log(response);
      if (response.success === true) {
        toast.success(response.message);
        navigate("/Quiz");
      } else {
        toast.info(response.message);
      }
    } else {
      setShowModal(false);
    }
  };



  const handleChangeBatch = (event) => {
    setSelectedBatch(event.target.value);
    console.log("Selected Value:", event.target.value);
  };

  const handleCloseInvite = () => setShowInvite(false);
  const handleShowInvite = async () =>{
    // try{
    //  // debugger
    //   const response=await HttpClient.post('/invite/create');
    //   console.log(response)
    //   setInviteLink(response?.data?.inviteLink);
    //   setShowInvite(true);
    // }catch(err){
    //   toast.error(err?.response?.data?.message||"internal server error");
    // }
    setShowInvite(true);
  }


  const generateInviteLink=async()=>{
    try{
      // debugger

       if(!selectedBatch){
        toast.error('please select a batch first')
        return
       }
       const response=await HttpClient.post('/invite/create',{
        batch:selectedBatch
       });
       console.log(response)
       setInviteLink(response?.data?.inviteLink);
       setShowInvite(true);
     }catch(err){
       toast.error(err?.response?.data?.message||"internal server error");
     }

  }

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    toast.info('Invite link copied!');
    setInviteLink('');
    setShowInvite(false)
  };

  console.log(location.pathname, "ooll");
  const pathSegments = location.pathname.split("/");
  const extractedSegment = pathSegments[1];

  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        width: "79%",
        left: "21%",
        zIndex: "1",
      }}
      className="bg-body-tertiaryb"
    >
      <Navbar className=" desktop1" style={{ height: "98px" , margin: "0px"}}>
        <Container style={{ paddingLeft: "2rem", paddingRight: "2rem" }}>
          <Navbar.Brand className="subscrip d-flex align-items-center">
            {!location.pathname.includes("/Quiz/") && (
              <h3 style={{ fontWeight: "700" }}>
                {HeadingName[extractedSegment]}
              </h3>
            )}
            {location.pathname.includes("/Quiz/") && (
              <div className="d-flex align-items-center">
                <span>
                  {location.pathname.split("/")[1]}/{data?.activeQuiz?.subject}
                </span>
                <Button
                  variant="link"
                  className="ms-2"
                  onClick={handleDeleteClick}
                >
                  <img
                    src="/img/delete.svg"
                    style={{ width: "1.5rem", height: "1.5rem" }}
                    alt=""
                  />
                </Button>
              </div>
            )}
          </Navbar.Brand>
          {/* <Home /> */}

          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              <button style={{border:'none'}} onClick={handleShowInvite}>
              {
              sessionStorage.getItem('role')!='institute-tutor' && <CiShare2 className="shareT" />
             }
              
              </button>
             {" "}
              <IoIosNotificationsOutline
              //style={{cursor:'pointer'}}
               onClick={()=>setNotificationModel(true)}
               className="shareT" />
              {/* <Link to='/Profile'><span className='tst'>{userData.firstName[0]+userData.lastName[0]}</span></Link> */}
              <Link
                to={location.pathname === "/Profile" ? "/Home" : "/Profile"}
              >
                <span className="tst">{profilename}</span>
              </Link>
            </Navbar.Text>
            {/* {role === "Institute" ? (
              ""
            ) : (
              <Link to="/Subscription" className="Subscribe">
                Subscribe{" "}
              </Link>
            )} */}
             <Link to="/Subscription" className="Subscribe">
                Subscribe{" "}
              </Link>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {showModal && <ConfirmationModal handleModalClick={handleModalClick} />}
      <Modal show={showInvite} onHide={handleCloseInvite} centered>
        <Modal.Header closeButton>
          <Modal.Title>Student Invite Link</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         {
          inviteLink.length===0 &&
          <>
           <Form.Group className="mb-3">


<Form.Select required className="mb-3" value={selectedBatch} onChange={handleChangeBatch}>
<option className="mb-3" disabled value="">Choose batch</option>
{
  JSON.parse(sessionStorage.getItem('batch'))?.map((item)=>(
    <option value={item}>{item}</option>
  ))
}
</Form.Select>
 

</Form.Group>
<Button type="submit" variant="outline-primary" onClick={generateInviteLink} className="me-2">
  generate Link
</Button>
          </>
         }
           {
            inviteLink.length>0 &&
            <div className="mt-2">
            <Form.Control
              type="text"
              value={inviteLink}
              readOnly
              className="text-muted"
            />
            <Button variant="outline-primary" onClick={handleCopy} className="me-2 mt-2 mb-2">
            Copy Link
          </Button>
            </div>
           }
         
          <Button variant="secondary" onClick={handleCloseInvite}>
            Close
          </Button>
        </Modal.Body>
      </Modal>


      <Modal show={notificationModel} onHide={()=>setNotificationModel(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Notifications</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default TopBar;
