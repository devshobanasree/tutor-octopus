import React, { useState, useEffect } from "react";
import MobilemenuNavbar from "../SideNavbar/MobilemenuNavbar";
import Sidenavbar from "../SideNavbar/Sidenavbar";
import TopBar from "../SideNavbar/TopBar";
import CommonAllTable from "../../Components/Common/commonAllTable";
import { Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { setQuizes } from "../../redux/quizslice";
import { ReadQuiz } from "../../apicalls/Questions";
import CommonTable from "../../Components/Common/commonTable";
import { useLocation } from "react-router-dom";


const ExamRecord = ({ userData }) => {


  const date = new Date();
  const location = useLocation();

  const dispatch=useDispatch();

  const formatDate = (date) => 
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

 
  const formattedDate = formatDate(date);

  const fetchData = async () => {
    //setloading(true)
    //debugger
    const quiType = location.pathname;
    const type = quiType.split('/');
    const practicePart = type[type.length - 1];
    const Quizes = await ReadQuiz({
      userId: sessionStorage.getItem("userId"),
      role: "Teacher",
      quizType:practicePart
    });
    if(Quizes){
      //setloading(false);
    }
    dispatch(setQuizes(Quizes));
  };


  //THIS IS UPCOMING QUIZ NOT PREVIOUS
  const previousQuiz = useSelector((state) => {
    return state?.quiz?.data?.filter((item) => item.date<=formattedDate );
  });

 // console.log(previousQuiz)




  useEffect(() => {
    fetchData();
  }, []);

 

  return (
    <div>
     
            {/* THIS IS A CREATE-QUIZ TAB */}
            <div class="dashboard-header px-md-4">
            <Card className="addnewcard">
                        <Card.Body>
                          
                           
                              <CommonTable
                              head={['quiz-Details','description','passingCriteria','Questions','Appeared','Action']} 
                               data={previousQuiz} type='previous' date={formattedDate} examType='exam'
                              />   
                            
                          

                       
                                             
                        </Card.Body>
              </Card>
              </div>

            
          
    </div>
  );
};

export default ExamRecord;
