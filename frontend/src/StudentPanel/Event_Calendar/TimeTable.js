import React, { useEffect, useState } from "react";
import "react-big-calendar/lib/css/react-big-calendar.css";
// import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from "moment";

import "./Event_Calendar.css";
import { Card, Form } from "react-bootstrap";
import MobilemenuNavbarStu from "../SideNavbarStudent/MobilemenuNavbarStu";
import SidenavbarStu from "../SideNavbarStudent/SidenavbarStu";
import TopBarStu from "../SideNavbarStudent/TopBarStu";
import { Badge, Calendar } from "antd";
import { getStudentsCalender } from "../../redux/calendarSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// const localizer = momentLocalizer(moment);

const TimeTable = () => {
  const [events, setEvents] = useState([]);
  const [ShowModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [eventTitle, setEventTitle] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [selectEvent, setSelectEvent] = useState(null);
  const [view, setView] = useState("month"); // Default view is month
  const [batch, setBatch] = useState([]);

  // const handleSelectSlot = (slotInfo) => {
  //   setShowModal(true);
  //   setSelectedDate(slotInfo.start);
  //   setSelectEvent(null);
  // };

  const handleSelectEvent = (event) => {
    setShowModal(true);
    setSelectEvent(event);
    setEventTitle(event.title);
  };

  const saveEvent = () => {
    if (eventTitle && selectedDate && eventTime) {
      if (selectEvent) {
        const updatedEvent = { ...selectEvent, title: eventTitle };
        const updatedEvents = events.map((event) =>
          event === selectEvent ? updatedEvent : event
        );
        setEvents(updatedEvents);
      } else {
        const newEvent = {
          title: eventTitle,
          start: moment(selectedDate)
            .set({
              hour: eventTime.split(":")[0],
              minute: eventTime.split(":")[1],
            })
            .toDate(),
          end: moment(selectedDate)
            .set({
              hour: eventTime.split(":")[0],
              minute: eventTime.split(":")[1],
            })
            .add(1, "hours")
            .toDate(),
        };
        setEvents([...events, newEvent]);
      }
      setShowModal(false);
      setEventTitle("");
      setEventTime("");
      setSelectEvent(null);
    }
  };

  const deleteEvents = () => {
    if (selectEvent) {
      const updatedEvents = events.filter((event) => event !== selectEvent);
      setEvents(updatedEvents);
      setShowModal(false);
      setEventTitle("");
      setEventTime("");
      setSelectEvent(null);
    }
  };

  const handleNavigate = (action) => {
    const newDate =
      action === "BACK"
        ? moment().subtract(1, view)
        : action === "TODAY"
        ? moment()
        : moment().add(1, view);

    setSelectedDate(newDate.toDate());
  };
  const dispatch = useDispatch();

 const getCalenders = () => {
    // const response = await getStudentsCalender(sessionStorage.getItem("userId"));
    dispatch(getStudentsCalender(sessionStorage.getItem("userId")));
    // if (response.success === true) {
    //   setEvents(response.data);
    // }
    // console.log(response, "kkres");
  };

  useEffect(() => {    
    getCalenders();
  }, []);

  const eventsData = useSelector((state) => state?.calendar?.studentEvents);

  console.log(eventsData, "hhdata");

  

  const disabledDate = (current) => {
    // Can not select days before today and today
    return current && current < moment().startOf("day");
  };

  const handleSelectSlot = (date) => {
    console.log("Selected date:", date);

    const formattedDate = moment(new Date(date?.$d)).format("DD/MM/YYYY");

    console.log("formattedDate", date);

    setSelectedDate(formattedDate);
  };

  const validRange = [
    moment().startOf("day"),
    moment().add(1, "month").endOf("day"),
  ];

  const navigate = useNavigate();
  const handleRoute = (value) => {
    console.log("studentdata", value);
    const routedate = moment(new Date(value?.$d)).format("DDMMYYYY")
    navigate(`/student/timetable-details/${routedate}`);
  };


  const dateCellRender = (value) => {
    const listData = eventsData.filter((item) => {
      return item?.date === moment(new Date(value?.$d)).format("DD/MM/YYYY");
    });

    console.log(listData, "eventlistdata");
    // console.log("==================", listData);
    // console.log(value, "nval");
    return (
      <>
        <div className="newone">
          {listData?.length > 0 && (
            <img
              src="/imgs/view.svg"
              height={17}
              width={17}
              alt=""
              className="view-icon position-absolute"
              style={{ top: "2px", right: "4px" }}
              onClick={() => handleRoute(value)}

            />
          )}
        </div>

        <ul className="events">
          {listData.map((item) => (
            <li key={item._id}>
              <Badge status={""} text={item.subject} />
            </li>
          ))}
        </ul>
      </>
    );
  };
  const cellRender = (current, info) => {
    if (info.type === "date") return dateCellRender(current);
    return info.originNode;
  };

  return (
    <div>
      <div
        className="dashboard-header"
      >
        <div class="container rougw">
          <div class="row">
            <div class="col-xs-12 col-sm-12">
              <select
                aria-label="Default select example "
                className="selecthh"
                style={{
                  border: "none",
                  fontWeight: "600",
                  color: "black",
                  background: "#f5efef",
                  backgroundColor: "#f5efef",
                }}
              >
                <option>Teacher Attandance</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </select>
            </div>
          </div>

          <div class="row bbbcolrow">
            <div class="col-xs-12 col-sm-5 bbbcol">
              <div class="boxnm">
                <p style={{ margin: "0px" }}>Days Present</p>
                <h5 style={{ margin: "0px" }}>21</h5>
              </div>
            </div>

            <div class="col-xs-12 col-sm-5 bbbcol">
              <div class="boxnm">
                <p style={{ margin: "0px" }}>Days Absent</p>
                <h5>01</h5>
              </div>
            </div>
            <div class="col-xs-12 col-sm-1 bbbcol"></div>
          </div>
        </div>

        <Card className="addnewcard09">
          <Card.Body className="addstutnet109">
            <Calendar
              // onPanelChange={onPanelChange}
              disabledDate={disabledDate}
              onSelect={handleSelectSlot}
              validRange={validRange}
              mode="month"
              cellRender={cellRender}
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default TimeTable;
