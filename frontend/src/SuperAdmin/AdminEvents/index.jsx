import React, { useState } from 'react'
import { useEffect } from 'react';
import { HttpClient } from '../../server/client/http';

const AdminEvents = () => {
   const [sessionsToday, setTodaysSessions] = useState([]);

     const getTodaysSessions = async () => {
      const dateToday = new Date();
  
      const day = String(dateToday.getDate()).padStart(2, "0"); // Get day and pad with 0 if needed
      const month = String(dateToday.getMonth() + 1).padStart(2, "0"); // Get month (0-based) and pad
      const year = dateToday.getFullYear(); // Get full year
  
      const formattedDate = `${day}/${month}/${year}`;
           debugger;
           const response = await HttpClient.get(
             `superadmin/upcomingEventList`,
                { _id: sessionStorage.getItem("userId"),role:'teacher' },
           ); // Axios automatically parses JSON
          
           const data = response?.data?.data;
          
        const onlySessionsToday = data?.filter(
          (each) => each.date === formattedDate
        );
        setTodaysSessions(onlySessionsToday);
         };

     useEffect(() => {
       getTodaysSessions();
     }, []);
  return (
    <div>
       {sessionsToday?.length > 0 ? (
        
        <div className="row">
        {sessionsToday.map((event) => (
          <div className="col-md-6 col-lg-4 mb-4" key={event._id}>
             <div className="card" style={{width:"300px"}}>
            <div className="card-header bg-primary text-white d-flex gap-2">
            <i className="bi bi-alarm"></i>
                  {event?.status==="start" && <strong>This class is live</strong>}
                  {event?.status==="upcoming" &&<strong>Upcoming class at {event?.startTime}</strong>}
                
                  {event?.status==="end" && <strong>This class is over</strong>}
            </div>
              <div className="card-body">
              <h5 className="card-title">Topic</h5>
              <h2 className="card-text">{event?.lesson}</h2>
                {/* <h5 className="card-title">{event?.lesson}</h5> */}
                <p className="card-text mb-2">Subject: <b>{event?.subject}</b></p>
                <p className="card-text">
                  View details: {event?.description.substring(0,60)}<b>...</b>
                </p>
                <p className="card-text">
                  Institute: {event?.managedBy?.businessName}<b>...</b>
                </p>
               
              </div>
            </div>
          </div>
        ))}
      </div>
          
        ) : (
          <>
            <div>
              <img src="./img/Calendar.png" className="calender5" alt="" />
              <p
                className="text-center my-4"
                style={{ color: "black", fontWeight: "700" }}
              >
                There's nothing on your schedule for today
              </p>
            </div>
          </>
        )}
        
    </div>
  )
}

export default AdminEvents