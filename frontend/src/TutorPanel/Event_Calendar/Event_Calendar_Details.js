import React, { useEffect, useState } from "react";
import { getCalendertRouter } from "../../apicalls/Calender";
import { useLocation } from "react-router-dom";
import EventCalendarTable from "../../Components/Tables/EventCalendarTable/EventCalendarTable";
import { useSelector } from "react-redux";

const EventCalendarDetails = () => {
  // const [events, setEvents] = useState([]);

  const location = useLocation();

  console.log(location.pathname, "locc");

  const { eventDetails } = useSelector((state) => state?.calendar);


  const extractAndFormatDate = (url) => {
    const datePart = url.split("/").pop();

    const day = datePart.substring(0, 2);
    const month = datePart.substring(2, 4);
    const year = datePart.substring(4, 8);

    const formattedDate = `${day}/${month}/${year}`;

    return formattedDate;
  };

  const formattedDate = extractAndFormatDate(location.pathname);
  console.log(formattedDate, "kkdate");

  // const getCalenders = async () => {
  //   const response = await getCalendertRouter(sessionStorage.getItem("userId"));
  //   if (response.success === true) {
  //     setEvents(response.data);
  //   }
  // };
  // useEffect(() => {
  //   getCalenders();
  // }, []);

  // console.log(events, "uuuuuuuuuuuevents");

  const listData = eventDetails.filter((item) => {
    return item?.date === formattedDate;
  });

  // console.log(listData, "listccc");
  const times = [
    "9:00",
    "9:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "01:00",
    "01:30",
    "02:00",
    "02:30",
    "03:00",
    "03:30",
    "04:00",
    "04:30",
    "05:00",
    "05:30",
    "06:00",
  ];
  let newData = {};
  for (let i = 0; i < times.length; i++) {
    listData.forEach((item) => {
      if (item.startTime === times[i]) {
        newData[times[i]] = item.batch;
      }
    });
  }

  console.log(newData, "nn");

  return (
    <div>
      <div className="container-fluid">
        <div className="row">
          <div className="dashboard-header px-md-4">
            <div class="container rougw">
              <div class="row">
                <div className="col-12">
                  <div class="card">
                    <div
                      class="card-header"
                      style={{ backgroundColor: "#A2C9FD" }}
                    >
                      All Day - <b>{formattedDate}</b>
                    </div>
                    <div class="card-body py-3" style={{ fontSize: "14px" }}>
                      {/* {times.map((time, i) => {
                        return (
                          <div
                            key={i}
                            className="d-flex gap-3"
                          >
                            <div className="" style={{width:'50px', height:'40px'}}>{time}</div>
                            <div className=" w-100 border bbottom" style={{height:'40px'}}>
                              {listData.map((item) => {
                                return (
                                  item?.startTime === time && (
                                    item.batch
                                  )
                                );
                              })}
                              </div>
                            </div>
                          
                        );
                      })} */}



                      <EventCalendarTable />
                        
                       
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default EventCalendarDetails;
