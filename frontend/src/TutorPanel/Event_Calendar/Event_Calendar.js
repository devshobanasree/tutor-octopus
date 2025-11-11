import React, { useEffect, useState } from "react";
import "react-big-calendar/lib/css/react-big-calendar.css";
// import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment"; 
import "./Event_Calendar.css";
import { toast } from "react-toastify";
import { Card } from "react-bootstrap";
import {
  AddNewCalenderRouter,
  getCalendertRouter,
} from "../../apicalls/Calender";
import Table from "../../BackendComp/Table";
import {
  Button,
  Calendar,
  Form,
  Modal,
  Select,
  TimePicker,
  CalendarProps,
  Badge,
} from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';

// const localizer = momentLocalizer(moment);

const EventCalendar = ({ userData }) => {
  const [events, setEvents] = useState([]);
  const [ShowModal, setShowModal] = useState(false);
  const [addevent, setAddEvent] = useState(false);
  const [viewevents, setViewEvents] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [eventTitle, setEventTitle] = useState("");
  const [eventStartTime, setEventStartTime] = useState("");
  const [eventEndTime, setEventEndTime] = useState("");
  const [loading,setLoading]=useState(false);

  // setEventEndTime
  const [description, setEventdesciption] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTutor, setSelectedTutor] = useState("");
  const [addevtBtn, setaddevtBtn] = useState(true);
  const [batch, setBatch] = useState([]); 
  const [timeRange, setTimeRange] = useState(null);
  const [subjectList,setsubjectList]=useState([]);
 // const [tutorList,setTutorList]=useState({label:[],value:[]});

  const loginData=useSelector((state)=>
    {
      return state?.userData
    });
  const [tutorList,setTutorList]=useState([]);

  // setTutorList(
  //   {
  //     ids:loginData?.userData?.subTutorList?.map((obj)=>obj._id),
  //      email:loginData?.userData?.subTutorList?.map((obj)=>obj.email)
  //   }
  // )
//console.log(loginData,"..............subTutors-49");

  const [selectEvent, setSelectEvent] = useState(null);
  const [view, setView] = useState("month"); // Default view is month

  const onPanelChange = (value, mode) => {
    console.log(value, "helll");
  };

  const disabledDate = (current) => {
    // Can not select days before today and today
    return current && current < moment().startOf("day");
  };

  useEffect(() => {
    const newset = Array.from(
      new Set(JSON.parse(sessionStorage.getItem("batch")))
    );

    let options = newset.map((item) => ({ label: item, value: item }));
    console.log(options, "options");
    // if (newset.length > 0) {
    setBatch(options);
    // }
  }, []);

  useEffect(() => {
   // debugger
    if (loginData?.userData?.subTutorList) {
      let options=loginData?.userData?.subTutorList.map((obj)=>({label:obj.email,value:obj._id}));
      setTutorList([{label:loginData?.userData?.user,value:loginData?.userData?.id},...options]);
    }
  }, [loginData]); // This runs only when loginData changes

  // const handleSelectSlot = (slotInfo) => {
  //   console.log("chekc", slotInfo);
  //   setShowModal(true);
  //   const momentDate = moment(slotInfo.start);
  //   const formattedDate = momentDate.format("DD/MM/YYYY");
  //   setSelectedDate(formattedDate);
  //   setSelectEvent(null);
  // };

  const handleSelectSlot = (date) => {
    console.log("Selected date:", date);
    // setShowModal(true);
    // const formattedDate = date.format("DD/MM/YYYY");

    const formattedDate = moment(new Date(date?.$d)).format("DD/MM/YYYY");

    console.log("formattedDate", date);

    setSelectedDate(formattedDate);
    setSelectEvent(null);
    setaddevtBtn(false);
  };

  const handleSelectEvent = (event) => {
    console.log(event, "selctenn");
    setShowModal(true);
    setSelectEvent(event);
    setEventTitle(event[0].eventTitle);
    // setEventTime(event[0].time.substring(0, 5));
  };

  const saveEvent = async () => {

   // debugger;
   setLoading(true);
    if (
      selectedBatch &&
      eventTitle &&
     //selectedTutor&&
      selectedDate &&
      eventStartTime &&
      eventEndTime &&
      description
    ) {
      const newEvent = {
        batch: selectedBatch,
        subject: selectedSubject,
        lesson: eventTitle,
        startTime: eventStartTime,
        duration: durationInMinutes,
        endTime: eventEndTime,
        date: selectedDate,
        description: description,
        managedBy: sessionStorage.getItem("userId"),
        access:selectedTutor==="self"?null:selectedTutor
      };

      const callback = () => {
        setAddEvent(false);
      };
    console.log(newEvent, "newEventnewEvent");

      const res = await AddNewCalenderRouter(newEvent, callback);
      setLoading(false);
      console.log(res, "pres");

      if (res && res.data && res.data.success === true) {
        toast.success("Event added successfully");
        callback();
        // console.log(callback, "ff");
        getCalenders();
      } else if (res && res.data && res.data.success === false) {
        toast.error(res.data.message || "Failed to add event");
        // callback();
      } else {
        // console.log(res, "pres");
        // toast.error(res.error);
        // callback();
      }
     // console.log(res, "ress");
      // }
      // setShowModal(false);
      // setEventTitle("");
      // setEventStartTime("");
      // setEventEndTime("");
      // setSelectEvent(null);
    }
    else if(!eventStartTime || !eventEndTime){
      toast.error("Enter Duration")
    }

    //console.log("apple");
  };

  const deleteEvents = () => {
    if (selectEvent) {
      const updatedEvents = events.filter((event) => event !== selectEvent);
      setEvents(updatedEvents);
      setShowModal(false);
      setEventTitle("");
      setEventStartTime("");
      setEventEndTime("");
      setSelectEvent(null);
      setEventdesciption("");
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

  const getCalenders = async () => {
    const response = await getCalendertRouter(sessionStorage.getItem("userId"));
    console.log(response, "dd");
    if (response.success === true) {
      setEvents(response.data);

      // console.log(events, "getevData");
    }
  };

  useEffect(() => {
    getCalenders();
  }, []);

  const CustomEvent = ({ event }) => {
    console.log(event);
    return (
      <div>
        {/* Customize the content as per your requirement */}
        <strong>done</strong>
        <p>done</p>
      </div>
    );
  };

  const handleOk = () => {
    console.log("handleok");
  };

  const handleCancel = () => {
    console.log("handlecancel");
  };

  const onchange = () => {
    console.log("on change");
  };

  const [durationInMinutes, setDuratoininiutes] = useState("");

  const handleTimeChange = (time) => {
    if (!time || !time[0] || !time[1]) {
      return;
    }
    const [start, end] = time;
console.log(time, "timeme");
    const startmomentDate = moment(start?.$d);
    const starttimeString = startmomentDate.format("HH:mm");
    setEventStartTime(starttimeString);

    const endmomentDate = moment(end?.$d);
    const endtimeString = endmomentDate.format("HH:mm");
    setEventEndTime(endtimeString);

    console.log(time, "timeeee");
    const duration = moment.duration(end.diff(start));
    console.log(duration, "duration");

    setDuratoininiutes(duration.asMinutes());
    console.log(durationInMinutes, "durationInMinutes");

    // if (durationInMinutes < 30) {
    //   toast.error("Duration should be at least 30 minutes");
    //   setTimeRange(null);
    //   time = [];
    // } else if (durationInMinutes > 180) {
    //   // debugger;
    //   console.log("?????????????????");
    //   toast.error("Duration should not exceed 3 hours");
    //   setTimeRange(null);
    //   time = [];
    // } else
    // {
    setTimeRange(time);
    // }
  };

  const newfunv = () => {
    setAddEvent(true);
  };

  const validRange = [
    moment().startOf("day"),
    moment().add(10, "years").endOf("month"),
  ];
  const navigate = useNavigate();

  const handleRoute = (value) => {
    console.log("hanid", value);
    const routedate = moment(new Date(value?.$d)).format("DDMMYYYY")
    navigate(`/Event_Calendar_details/${routedate}`);
  };

  const dateCellRender = (value) => {
    const listData = events.filter((item) => {
      console.log("<<<<<<<<<<< item date", item?.date);
      console.log(
        "<<<<<<<<<<< calendra date",

        moment(new Date(value?.$d)).format("DD/MM/YYYY")
      );
      return item?.date === moment(new Date(value?.$d)).format("DD/MM/YYYY");

      // return item
    });

    //console.log(listData, "liss");
    console.log("==================", listData);
    console.log(value, "nval");
    return (
      <>
        <div className="newone">
          {/* <img
            src="./imgs/edit.svg"
            height={17}
            width={17}
            alt=""
            className="view-icon position-absolute"
            style={{ top: "2px", right: "25px" }}
          /> */}
          {
            listData?.length > 0 &&

          <img
          src="./imgs/view.svg"
          height={17}
          width={17}
          alt=""
          className="view-icon position-absolute"
          style={{ top: "2px", right: "4px" }}
          onClick={() => handleRoute(value)}
          />
        }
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
console.log(selectedDate, "llaa");
console.log();
  const disabledTime = () => {
    const today = moment().format('DD/MM/YYYY');
    if (selectedDate && selectedDate === today) {
      const currentHour = moment().hour();
      const currentMinute = moment().minute();
      return {
        disabledHours: () => [...Array(currentHour).keys()],
        disabledMinutes: (hour) => hour === currentHour ? [...Array(currentMinute).keys()] : [],
      };
    }
    return {};
  };

  return (
    <div>
      <div className="container-fluid">
        <div className="row">
          <div className="dashboard-header">
            <div class="container rougw">
              <div class="row">
                <div class="col-xs-12 col-sm-12 p-3 d-flex justify-content-between align-items-center">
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
                    <option>Teacher Attendance</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                  </select>
                  <button
                    // onClick={newfunv}
                    style={{
                      backgroundColor: "#1177FE",
                    }}
                    // disabled={selectedDate < moment().startOf("day")}
                    className="bthnui"
                  >
                    View Events
                  </button>
                </div>
              </div>
              <div class="row">
                <div class="col-xs-12 col-sm-5 bbbcol">
                  <div class="boxnm">
                    <p style={{ margin: "0px" }}>Live Classes Taken</p>
                    <h5 style={{ margin: "0px" }}>21</h5>
                  </div>
                </div>

                <div class="col-xs-12 col-sm-5 bbbcol">
                  <div class="boxnm">
                    <p style={{ margin: "0px" }}>Live Classes Missed</p>
                    <h5>01</h5>
                  </div>
                </div>
                <div class="col-xs-12 col-sm-1 bbbcol"></div>
              </div>
            </div>
            <Card className="addnewcard09">
              <Card.Body className="addstutnet109">
                <div className="position-relative">
                  <div
                    className="position-absolute"
                  >
                    <button
                      onClick={newfunv}
                      style={{
                        backgroundColor: addevtBtn ? "#61A1FE" : "#1177FE",
                      }}
                      disabled={selectedDate < moment().startOf("day")}
                      className="bthnui "
                    >
                      Add Event
                    </button>
                    {/* <button
                      onClick={newfunv}
                      style={{
                        backgroundColor: addevtBtn ? "#61A1FE" : "#1177FE",
                      }}
                      disabled={selectedDate < moment().startOf("day")}
                      className="bthnui"
                    >
                      View Events
                    </button> */}
                  </div>

                  {/* <button
                    onClick={newfunv}
                    style={{backgroundColor: addevtBtn ? "#61A1FE" : "#1177FE"}}
                    disabled={addevtBtn}
                    className="bthnui position-absolute"
                  >
                    Add Event
                  </button> */}

                  {/* <div className="p-2 bg-white border rounded rounded-2"> */}
                  <Calendar
                    // onPanelChange={onPanelChange}
                    disabledDate={disabledDate}
                    onSelect={handleSelectSlot}
                    validRange={validRange}
                    mode="month"
                    cellRender={cellRender}
                  />
                  {/* </div> */}
                  {/* <div style={{ marginBottom: "10px" }}>
                    <div class="containern ">
                      <div class="row broeur8">
                         
                        <div class="col-12 mnnnn d-flex justify-content-end">
                          <div class="">
                            <button
                              onClick={() => handleNavigate("BACK")}
                              className="bthnui"
                            >
                              Back
                            </button>
                            <button
                              onClick={() => handleNavigate("TODAY")}
                              className="bthnui"
                            >
                              Today
                            </button>
                            <button
                              onClick={() => handleNavigate("NEXT")}
                              className="bthnui"
                            >
                              Next
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div> */}

                  {/* {events.length > 0 && <Table data={events} />} */}
                  {addevent && (
                    <>
                      <div
                        className="modal"
                        style={{
                          display: "block",
                          backgroundColor: "#8080807d",
                          position: "fixed",
                          top: 0,
                          border: 0,
                          left: 0,
                          right: 0,
                          zIndex: 4,
                        }}
                      >
                        <div className="modal-dialog">
                          <div className="modal-content">
                            <div className="modal-header">
                              {addevent && (
                                <h5 className="modal-title">
                                  {selectEvent ? "Edit Event" : "Add Event"}
                                </h5>
                              )}
                              <button
                                type="button"
                                className="btn-close"
                                onClick={() => {
                                  setShowModal(false);
                                  setEventTitle("");
                                  setEventStartTime("");
                                  setEventEndTime("");
                                  setSelectEvent(null);
                                  setEventdesciption("");
                                  setAddEvent(false);
                                  setSelectedBatch(null);
                                }}
                              ></button>
                            </div>

                            <Form onFinish={saveEvent}>
                              <div className="modal-body addEventModal">
                                <div style={{ height: "85px" }}>
                                  <Form.Item
                                    rules={[
                                      {
                                        required: true,
                                        message: "Enter Batch!",
                                      },
                                    ]}
                                    layout="vertical"
                                    label="Batch"
                                    name="Select Batch"
                                    // className="mb-2"
                                    style={{
                                      width: "100%",
                                      // height: "50px",
                                    }}
                                  >
                                    <Select
                                      placeholder={"Select Batch"}
                                      onChange={(e) => {
                                      //  debugger;
                                        setSelectedBatch(e); // Access the value of the selected option
                                        const batchDetailsList = Array.from(
                                          new Set(
                                            JSON.parse(
                                              sessionStorage.getItem(
                                                "batchDetails"
                                              )
                                            )
                                          )
                                        );
                                        const requiredBatch =
                                          batchDetailsList.find(
                                            (item) => item.batchname === e // Compare with the selected value
                                          );
                                          let options = requiredBatch?.subject.map((item) => ({ label: item, value: item}));
                                          setsubjectList(options); // Set the subject list if available
                                      }}
                                      value={
                                        selectedBatch
                                          ? {
                                              value: selectedBatch,
                                              label: selectedBatch,
                                            }
                                          : null
                                      } // Set the selected value
                                      options={batch} // Assuming batch is an array of { value, label } objects
                                      style={{ height: "38px" }}
                                    />
                                  </Form.Item>
                                </div>

                                <div style={{ height: "85px" }}>
                                  <Form.Item
                                    rules={[
                                      {
                                        required: true,
                                        message: "Enter Subject!",
                                      },
                                    ]}
                                    layout="vertical"
                                    label="Subject"
                                    name="Select Website"
                                    // className="mb-2"
                                    style={{
                                      width: "100%",
                                      // height: "50px",
                                    }}
                                  >
                                    <Select
                                      // defaultValue="lucy"
                                      placeholder={"Select Subject"}
                                      onChange={(e) => {
                                        //debugger
                                        setSelectedSubject(e);
                                      }}
                                      value={selectedSubject}
                                      options={subjectList}
                                      style={{ height: "38px" }}
                                      disabled={selectedBatch ? false : true}
                                      // className={`me-1`}
                                    />
                                  </Form.Item>
                                </div>

                               {
                                loginData?.userData?.role==='Institute' &&
                                <div style={{ height: "85px" }}>
                                <Form.Item
                                  rules={[
                                    {
                                      required: true,
                                      message: "Select Tutor",
                                    },
                                  ]}
                                  layout="vertical"
                                  label="Tutor"
                                  name="Select Tutor"
                                  // className="mb-2"
                                  style={{
                                    width: "100%",
                                    // height: "50px",
                                  }}
                                >
                                  <Select
                                    // defaultValue="lucy"
                                    placeholder={"Select Tutor"}
                                    onChange={(e) => {
                                      //debugger
                                      setSelectedTutor(e);
                                    }}
                                    value={selectedTutor}
                                    options={tutorList}
                                    style={{ height: "38px" }}
                                    disabled={selectedBatch ? false : true}
                                    // className={`me-1`}
                                  />
                                </Form.Item>
                              </div>
                               }

                                <div style={{ height: "85px" }}>
                                  <label
                                    className="d-flex align-items-center"
                                    style={{ height: "30px" }}
                                  >
                                    <div
                                      style={{
                                        color: "#ff4d4f",
                                        fontSize: "20px",
                                        paddingTop: "7px",
                                        marginRight: "3px",
                                      }}
                                    >
                                      *{" "}
                                    </div>{" "}
                                    Duration
                                  </label>
                                  <Form.Item
                                    // rules={[
                                    //   {
                                    //     required: true,
                                    //     message: "Enter Event Duration!",
                                    //   },
                                    // ]}
                                    layout="vertical"
                                    // label="Duration"
                                    name="Event Duration"
                                    // className="mb-2"
                                    style={{
                                      width: "100%",
                                      // height: "50px",
                                    }}
                                  >
                                    <div className="">
                                      <TimePicker.RangePicker
                                        format="HH:mm"
                                        style={{
                                          width: "100%",
                                          height: "38px",
                                        }}
                                        onChange={(e) => handleTimeChange(e)}
                                        // value={timeRange}
                                        disabledTime={disabledTime}
                                      />
                                    </div>
                                  </Form.Item>
                                </div>
                                <div style={{ height: "85px" }}>
                                  <Form.Item
                                    rules={[
                                      {
                                        required: true,
                                        message: "Enter Event Title!",
                                      },
                                    ]}
                                    layout="vertical"
                                    label="Title"
                                    name="Event Title"
                                    // className="mb-2"
                                    style={{
                                      width: "100%",
                                      // height: "50px",
                                    }}
                                  >
                                    <input
                                      type="text"
                                      className="form-control"
                                      id="eventTitle"
                                      value={eventTitle}
                                      onChange={(e) =>
                                        setEventTitle(e.target.value)
                                      }
                                      style={{ borderRadius: "4px" }}
                                    />
                                  </Form.Item>
                                </div>
                                <div style={{ height: "140px" }}>
                                  <Form.Item
                                    rules={[
                                      {
                                        required: true,
                                        message: "Enter Event Description!",
                                      },
                                    ]}
                                    label="Description"
                                    layout="vertical"
                                    name="Description"
                                    className="mb-0"
                                    style={{
                                      width: "100%",
                                      height: "120px",
                                    }}
                                  >
                                    <textarea
                                      className="form-control"
                                      name="description"
                                      rows="3"
                                      value={description}
                                      onChange={(e) =>
                                        setEventdesciption(e.target.value)
                                      }
                                      style={{
                                        borderRadius: "4px",
                                        height: "130px",
                                      }}
                                    ></textarea>
                                  </Form.Item>
                                </div>
                              </div>

                              <div className="modal-footer mt-0">
                                {selectEvent && (
                                  <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={deleteEvents}
                                    style={{ borderRadius: "4px" }}
                                  >
                                    Delete Event
                                  </button>
                                )}
                               {
                                loading===false?
                                <button
                                type="submit"
                                // onClick={saveEvent}
                                className="btn btn-primary"
                                style={{ borderRadius: "4px" }}
                                htmlType="submit"
                              >
                                {/* Save changes */}
                                Add
                              </button>:
                              <div class="spinner-border" role="status">
                              <span class="sr-only"></span>
                            </div>
                               }
                              </div>
                            </Form>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
