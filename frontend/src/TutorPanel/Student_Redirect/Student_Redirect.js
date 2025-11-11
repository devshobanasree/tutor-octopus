
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button, Container, Form, Modal, Navbar, Stack } from 'react-bootstrap'
import { CiShare2 } from 'react-icons/ci'
import { IoIosNotificationsOutline } from 'react-icons/io'
import './Student_Redirect.css'
import { GoPencil } from "react-icons/go";
import MobilemenuNavbar from '../SideNavbar/MobilemenuNavbar'
import Sidenavbar from '../SideNavbar/Sidenavbar'
import TopBar from '../SideNavbar/TopBar'
import { useState } from 'react'
import NewPassword from '../../Components/ForgetPassword/NewPassword'
import { toast } from 'react-toastify'
import { ChangePassword } from '../../apicalls/User'
import Lazyloading from '../../BackendComp/Lazy'
// import LogoutModal from '../../BackendComp/LogoutModal'
const Student_Redirect = ({userData}) => {


    const navigate=useNavigate();
    const [passwordModal, setPasswordModalOpen] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [loading,setLoading]=useState(false);

    const handlePasswordChange = async () => {
        // Logic to handle password change goes here, e.g., making an API call to update the password.
       // console.log('New Password:', newPassword);
       //setPasswordModalOpen(true)
       if (newPassword.length < 6 || newPassword.length > 10) {
        toast.info('Password length should be between 6 to 10 characters');
        return;
      }
      const passwordStrengthRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[a-zA-Z]).{6,10}$/;
      if (!passwordStrengthRegex.test(newPassword)) {
        toast.error('Password must contain at least one uppercase letter, one lowercase letter, one number, one special character, and be 6 to 10 characters long');
        return;
      }
      try {
        setLoading(true)
        const response = await ChangePassword({
          userId: sessionStorage.getItem('userId'),
          password: newPassword,
        });
        if (response) {
            setLoading(false)
          if (response.success === true) {
            toast.success(response.message);
           // navigate('/login');

          } else {
            toast.info(response.message);
          }
        } else {
          toast.info('authentication error');
        }
      } catch (error) {
        console.error('Error occurred:', error);
        toast.error('An error occurred. Please try again later.');
        setPasswordModalOpen(false)
      }
        
        setPasswordModalOpen(false); // Close the modal after submitting
    };
    
    let profilename=sessionStorage.getItem('firstName')+" "+sessionStorage.getItem('lastName');
    let profileimg=sessionStorage.getItem('firstName').charAt(0)+sessionStorage.getItem('lastName').charAt(0);
    // const [LogoutModalbutton,setLogoutModalbutton]=useState(false);

    return (
        <div>
            {/* <MobilemenuNavbar userData={userData}/>
      <div class="container-fluid">
        <div class="row">
          <nav class="col-md-3 d-none d-md-block bg-light sidebar">
            <Sidenavbar/>
          </nav>
          <main role="main" class="col-md-8 col-lg-9 sidebar5">
            <TopBar userData={userData} /> */}
                        {/* <div className="dashboard-header px-md-4"> */}
                            {/* <h1 className="h2">Dashboard</h1> */}


                            <div className="dashboard-header px-md-4">
                                {/* <h1 className="h2">Dashboard</h1> */}

                                <div className="wrapperb wrap89">
                                    <div className="card4cardf">
                                        <h3 className="card-title4 text-center">{profileimg}</h3>
                                        <h4 className='text-center'>{profilename}</h4>
                                        <p className="card-content4 text-center">{userData.user}</p>

                                       <Link to='/Login'> <Button  className='logoutbutton'>Log out of all devices</Button></Link>
                                        {/* <Button onClick={()=>setLogoutModal(true)}  className='logoutbutton'>Log out of all devices</Button> */}
                                        <Button
                                         onClick={()=>setPasswordModalOpen(true)}
                                         className='logoutbutton1'>Change Password</Button>
                                    </div>
                                    <div className="card4cardf">
                                        <h5 className="card-title5">Attendance Preferences
                                            <Link to=''><GoPencil style={{ border: "1px solid black", padding: "2px", borderRadius: "5px", color: "black", margin: "0px 0px 0px 15px" }} /></Link>
                                        </h5>
                                        <p style={{ fontSize: "18px" }}>Overdue Attendance</p>
                                        <Form>
                                            <Form.Group className="p-2 " style={{ margin: "-20px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                <Form.Check type="radio" label="Show overdue attendance on homepage" className='chechk' />
                                            </Form.Group>

                                            <p style={{ fontSize: "18px" }} className='mt-4'>Default Notes View</p>
                                            <Stack direction="horizontal" gap={3} className='hrojgx'>



                                                <div className="p-2"> <Form.Group className="p-2 p09" style={{ margin: "-20px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                    <Form.Check type="radio" label="Student" className='chechk' />
                                                </Form.Group></div>
                                                <div className="p-2"> <Form.Group className="p-2 p09 " style={{ margin: "-20px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                    <Form.Check type="radio" label="Parent" className='chechk' />
                                                </Form.Group></div>
                                                <div className="p-2"> <Form.Group className="p-2 p09" style={{ margin: "-20px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                    <Form.Check type="radio" label="Private" className='chechk' />
                                                </Form.Group></div>
                                            </Stack>
                                        </Form>
                                    



                                    </div>

                                </div>

                                {/* <h1 className="h2">Dashboard</h1> */}

                                <div className="wrapperb">
                                    <div className="card4cardf">
                                        <h5 className="card-title5 mb-4">Default Settings
                                            <Link to=''><GoPencil style={{ border: "1px solid black", padding: "2px", borderRadius: "5px", color: "black", margin: "0px 0px 0px 15px" }} /></Link>
                                        </h5>
                                        <p style={{ fontSize: "18px", fontWeight: "600", color: "#515151", padding: "0px", margin: "0px" }} className=''>Default Lesson Category</p>

                                        <p style={{ padding: "0px", margin: "0px" }}>Lesson</p>
                                        <p style={{ fontSize: "18px", fontWeight: "600", color: "#515151", padding: "0px", margin: "0px" }} className=''>Default Lesson Duration</p>

                                        <p style={{ padding: "0px", margin: "0px" }}>30 Minutes</p>

                                        <p style={{ fontSize: "18px", fontWeight: "600", color: "#515151", padding: "0px", margin: "0px" }}>Default Billing</p>

                                        <p style={{ padding: "0px", margin: "0px" }}>Student pays based on the number of lessons taken</p>

                                        <p style={{ fontSize: "18px", fontWeight: "600", color: "#515151", padding: "0px", margin: "0px" }}>Default Lesson Price</p>
                                        <p style={{ padding: "0px", margin: "0px" }}>₹ 30.00</p>
                                    </div>
                                    <div className="card4cardf">
                                        <h5 className="card-title5">Email Notification Preferences
                                            <Link to=''><GoPencil style={{ border: "1px solid black", padding: "2px", borderRadius: "5px", color: "black", margin: "0px 0px 0px 15px" }} /></Link>
                                        </h5>
                                        <Form>
                                            <Form.Group className="p-2 " style={{ margin: "0px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                <Form.Check type="radio" label="Select what you'd like to be notified about via email and how often" className='chechk' />
                                            </Form.Group>

                                            <Form.Group className="p-2 " style={{ margin: "-10px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                <Form.Check type="radio" label="When any student registers for a lesson/event through the Student Portal" className='chechk' />
                                            </Form.Group>

                                            <Form.Group className="p-2 " style={{ margin: "-10px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                <Form.Check type="radio" label="When any parent or student completes the sign-up form" className='chechk' />
                                            </Form.Group>

                                            <Form.Group className="p-2 " style={{ margin: "-10px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                <Form.Check type="radio" label="When any parent or student disables email reminders" className='chechk' />
                                            </Form.Group>
                                            <Form.Group className="p-2 " style={{ margin: "-10px 0px 0px 0px" }} controlId="formBasicCheckbox">
                                                <Form.Check type="radio" label="Allow students to email me from the Study Log" className='chechk' />
                                            </Form.Group>
                                        </Form>
                                    </div>

                                </div>

                            </div>


                            <Modal show={passwordModal} onHide={() => setPasswordModalOpen(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Change Password</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group controlId="formNewPassword">
                            <Form.Label>New Password</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Enter new password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    {
                        loading?
                        <Lazyloading/>:
                       <>
                        <Button variant="secondary" onClick={() => setPasswordModalOpen(false)}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handlePasswordChange}>
                        Submit
                    </Button>
                       </>
                    }
                </Modal.Footer>
            </Modal>

                        </div>

        //              </main>
        //         </div>
        //     </div> 
        // </div>
    )
}


export default Student_Redirect
