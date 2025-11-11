import MobilemenuNavbaradmin from "../SideNavbaradmin/MobilemenuNavbaradmin";
import Sidenavbaradmin from "../SideNavbaradmin/Sidenavbaradmin";
import StudentList from "../../TutorPanel/StudentList/StudentList";
import { useEffect, useState } from "react";
import CommonAllTable from "../../Components/Common/commonAllTable";
import axios from "axios";
import { Spinner } from "react-bootstrap";
import { HttpClient } from "../../server/client/http";

const AdminStudent = ({ userData }) => {

  const [student,setStudent]=useState([]);
  const [loading,setloading]=useState(false);
  const getStudentData = async () => {
    try {
      setloading(true);
      const response = await HttpClient.get(`/superadmin/student`, {
        offset: 1,
      });
      if (response) {
        setloading(false);
      }
      setStudent(response?.data?.data);
      // console.log("Upgrade Successful:", response.data);
    } catch (error) {
      console.error("Error upgrading plan:", error);
    }
  };
  useEffect(()=>{
    getStudentData();
},[])

  return (
    <div class="dashboard-header px-md-4">
           {!loading?
            <CommonAllTable data={student} head={['_id','firstName','lastName','email','mobileNumber']}  />
            :<div className="d-flex justify-content-center align-items-center">
            <Spinner/> 
            </div>
          }

          </div>
  );
};

export default AdminStudent;
