"use client";
import React, { useEffect, useState } from "react";
import styles from "../OnlineResourcesTable/OnlineResourcesTable.css";
import {
  Form,
  Input,
  message,
  Select,
  Switch,
  Table,
  TimePicker,
  useForm,
} from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCalendertRouter, updateCalendar } from "../../../apicalls/Calender";
import { getCalenderEvent } from "../../../redux/calendarSlice";
import moment from "moment";
import { toast } from "react-toastify";

function EventCalendarTable(props) {
  const [events, setEvents] = useState([]);
  const [editEvent, setEditEvent] = useState(false);
  const [neweditid, setneweditId] = useState("");
  const [batch, setBatch] = useState([]);
  const [singleEventId, setSingleEventId] = useState("");

  const [eventStartTime, setEventStartTime] = useState("");
  const [eventEndTime, setEventEndTime] = useState("");
  const [durationInMinutes, setDuratoininiutes] = useState("");
  const [timeRange, setTimeRange] = useState(null);

  console.log(batch, "batches");

  const [eventDetails, setEventDetails] = useState({
    batch: "",
    date: "",
    description: "",
    duration: "",
    endTime: "",
    lesson: "",
    managedBy: "",
    startTime: "",
    subject: "",
  });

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

  const { singleEvent } = useSelector((state) => state?.calendar);

  const location = useLocation();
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
  const getCalenders = async () => {
    const response = await getCalendertRouter(sessionStorage.getItem("userId"));
    if (response.success === true) {
      setEvents(response.data);
    }
  };

  const listData = events.filter((item) => {
    return item?.date === formattedDate;
  });

  useEffect(() => {
    getCalenders();
  }, []);

  console.log(events, "uuuuuuuuuuuevents");

  listData.sort((a, b) => {
    return a.startTime.localeCompare(b.startTime);
  });

  console.log(listData, "listccc");

  // let editableData = { ...listData.filter((item)=> item?._id === neweditid)[0]}
  // console.log(editableData, "editableData");

  // useEffect(() => {
  //   setEventDetails({
  //        ...singleEvent
  //     });
  // }, [singleEvent])

  console.log(eventDetails, "eventDetails ---------------");

  const dispatch = useDispatch();

  const handleRoute = async (id) => {
    console.log(id, "tablenns");
    dispatch(getCalenderEvent(id?.key, successCallback));
    setSingleEventId(id?.key);
  };
  const successCallback = (data) => {
    setEventDetails({
      ...data,
      startTime: moment(data.startTime, "HH:mm"),
      endTime: moment(data.endTime, "HH:mm"),
    });
    console.log(eventDetails, "evenev");
    setEditEvent(true);
  };

  console.log(singleEvent, "llevent");

  const columns = [
    {
      title: "Start Time",
      dataIndex: "startTime",
      key: "startTime",
    },
    {
      title: "End Time",
      dataIndex: "endTime",
      key: "endTime",
    },
    {
      title: "Batch",
      dataIndex: "batch",
      key: "batch",
    },
    {
      title: "Topic",
      dataIndex: "lesson",
      key: "lesson",
    },

    // {
    //   title: "Action",
    //   key: "action",
    //   render: (key) => (
    //     <a
    //       key={key}
    //       className={`${styles.tdIcons}`}
    //       onClick={() => handleRoute(key)}
    //     > 
    //       <img src="/imgs/edit.svg" alt="" height={20} width={20} />
    //     </a>
    //   ),
    // },
  ];

  const datas = listData?.map((v, i) => {
    return {
      key: v?._id,
      batch: v?.batch,
      startTime: v?.startTime,
      endTime: v?.endTime,
      lesson: v?.lesson,
    };
  });

  const { RangePicker } = TimePicker;

  const saveEvent = async () => {
    console.log(eventDetails, "kkg");
    if (
      eventDetails?.batch &&
      eventDetails?.subject &&
      eventDetails?.lesson &&
      eventDetails?.date &&
      eventDetails?.startTime &&
      eventDetails?.endTime &&
      eventDetails?.description
    ) {
      const newEvent = {
        batch: eventDetails?.batch,
        subject: eventDetails?.subject,
        lesson: eventDetails?.lesson,
        startTime: eventDetails?.startTime,
        duration: durationInMinutes,
        endTime: eventDetails?.endTime,
        date: eventDetails?.date,
        description: eventDetails?.description,
        managedBy: sessionStorage.getItem("userId"),
      };

      const callback = () => {
        setEditEvent(false);
      };
      console.log(eventDetails, "newEventnewEvent");

      const res = dispatch(updateCalendar(newEvent, callback, singleEventId));
      // dispatch(updateCalendar(eventDetails, singleEventId));
      console.log(res, "updateCalendar");
      // debugger;
      // if (res && res.data && res.data.success === true) {
      //   toast.success("Event Saved successfully");
      //   callback();
      //   // console.log(callback, "ff");
      //   getCalenders();
      // } else if (res && res.data && res.data.success === false) {
      //   toast.error(res.data.error || "Failed to add event");
      //   // callback();
      // } else {
      // }
      // console.log(res, "ress");
    } else if (!eventStartTime || !eventEndTime) {
      toast.error("Enter Duration");
    }
  };

  const onChangeEventDetails = (e, key) => {
    if (key === "batch") {
      const batchData = batch?.filter((v) => v?.value === e);
      const batchName = batchData?.[0]?.label;
      setEventDetails({
        ...eventDetails,
        [key]: batchName,
      });
      return;
    } else if (key === "subject") {
      const batchData = batch?.filter((v) => v?.value === e);
      const batchName = batchData?.[0]?.label;
      setEventDetails({
        ...eventDetails,
        [key]: batchName,
      });
      return;
    }
    setEventDetails({ ...eventDetails, [key]: e.target.value });
  };

  // console.log(eventDetails, "kkdd");
  const handleTimeChange = (value) => {
    console.log("handleTimeChange called with value:", value);
    const startTime = moment(value[0]?.$d);
    setEventStartTime(startTime.format("HH:mm"));
    const endTime = moment(value[1].$d);
    setEventEndTime(endTime.format("HH:mm"));

    console.log("starttimeString", eventStartTime);
    console.log("endtimeString", eventEndTime);

    const duration = moment.duration(endTime.diff(startTime));
    setDuratoininiutes(duration.asMinutes());

    setEventDetails((prevDetails) => ({
      ...prevDetails,
      startTime: value[0] ? eventStartTime : "",
      endTime: value[1] ? eventEndTime : "",
      duration: durationInMinutes,
    }));
    console.log(eventDetails, "unm");
  };

  // const handleTimeChange = (time) => {
  //   console.log(time, "timerer");
  //   if (!time || !time[0] || !time[1]) {
  //     return;
  //   }
  //   const [start, end] = time;
  //   const startmomentDate = moment(start?.$d);
  //   const starttimeString = startmomentDate.format("HH:mm");
  //   setEventStartTime(starttimeString);

  //   const endmomentDate = moment(end?.$d);
  //   const endtimeString = endmomentDate.format("HH:mm");
  //   setEventEndTime(endtimeString);

  //   const duration = moment.duration(end.diff(start));

  //   setDuratoininiutes(duration.asMinutes());
  //   console.log(durationInMinutes, "durationInMinutes");

  //   setTimeRange(time);
  //   setEventDetails((prevDetails) => ({
  //     ...prevDetails,
  //     startTime: starttimeString,
  //     endTime: endtimeString,
  //     duration: duration,
  //   }));
  // };

  // const [form] = Form.useForm();
  // useEffect(() => {
  //   if (eventDetails.startTime && eventDetails.endTime) {
  //     form.setFieldsValue({
  //       eventTitle: eventDetails?.lesson,
  //       eventBatch: eventDetails?.batch,
  //       eventSubjects: eventDetails?.subject,
  //       eventDescription: eventDetails?.description,
  //       eventDuration: [
  //         moment(eventDetails.startTime, "HH:mm"),
  //         moment(eventDetails.endTime, "HH:mm"),
  //       ],
  //     });
  //   }
  // }, [eventDetails, form]);

  return (
    <>
      {datas.length > 0 ? (
        <>
          <Table
            className={`${styles.tablepagination} w-100`}
            columns={columns}
            dataSource={datas}
            pagination={false}
            // pagination={{ showSizeChanger: true, pageSize: pageSize ?? 10 , total : total, onChange : handlePageChange , current: page ?? 1 }}
            size="small"
            // scroll={{ x: 100 }}
          />
          {editEvent && (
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
                      <h5 className="modal-title">Edit Event</h5>
                      {console.log(eventDetails, "kkdd")}

                      <button
                        type="button"
                        className="btn-close"
                        onClick={() => {
                          //   setShowModal(false);
                          //   setEventTitle("");
                          //   setEventStartTime("");
                          //   setEventEndTime("");
                          //   setSelectEvent(null);
                          //   setEventdesciption("");
                          setEditEvent(false);
                          //   setSelectedBatch(null);
                        }}
                      ></button>
                    </div>

                    {/* <Form
                      onFinish={saveEvent}
                      form={form}
                      // initialValues={eventDetails}
                    > */}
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
                          name="eventBatch"
                          // className="mb-2"
                          style={{
                            width: "100%",
                            // height: "50px",
                          }}
                        >
                          <Select
                            // defaultValue="lucy"
                            placeholder={"Select Batch"}
                            // onChange={onchange}
                            onChange={(e) => onChangeEventDetails(e, "batch")}
                            defaultValue={eventDetails?.batch}
                            options={batch}
                            style={{ height: "38px" }}
                            // className={`me-1`}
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
                          name="eventSubjects"
                          // className="mb-2"
                          style={{
                            width: "100%",
                            // height: "50px",
                          }}
                        >
                          <Select
                            // defaultValue="lucy"
                            placeholder={"Select Subject"}
                            defaultValue={eventDetails?.subject}
                            onChange={(e) => onChangeEventDetails(e, "subject")}
                            options={batch}
                            style={{ height: "38px" }}
                            // disabled={selectedBatch ? false : true}
                            // className={`me-1`}
                          />
                        </Form.Item>
                      </div>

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
                        <Form>
                          <Form.Item
                            // rules={[
                            //   {
                            //     required: true,
                            //     message: "Enter Event Duration!",
                            //   },
                            // ]}
                            layout="vertical"
                            // label="Duration"
                            // name="eventDuration"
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
                                onChange={(val) => {
                                  console.log(val);
                                }}
                                // value={[
                                //   moment(eventDetails.startTime, "HH:mm"),
                                //   moment(eventDetails.endTime, "HH:mm"),
                                // ]}
                              />
                            </div>
                          </Form.Item>
                        </Form>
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
                          name="eventTitle"
                          // className="mb-2"
                          style={{
                            width: "100%",
                            // height: "50px",
                          }}
                        >
                          <Input
                            // type="text"
                            className="form-control"
                            id="eventTitle"
                            placeholder="Enter Title"
                            name="Title"
                            defaultValue={eventDetails?.lesson}
                            onChange={(e) => onChangeEventDetails(e, "lesson")}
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
                          name="eventDescription"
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
                            defaultValue={eventDetails?.description}
                            onChange={(e) =>
                              onChangeEventDetails(e, "description")
                            }
                            //   onChange={(e) =>
                            //     setEventdesciption(e.target.value)
                            //   }
                            style={{
                              borderRadius: "4px",
                              height: "130px",
                            }}
                          ></textarea>
                        </Form.Item>
                      </div>
                    </div>

                    <div className="modal-footer mt-0">
                      <button
                        type="submit"
                        onClick={saveEvent}
                        className="btn btn-primary"
                        style={{ borderRadius: "4px" }}
                        //   htmlType="submit"
                      >
                        {/* Save changes */}
                        Save
                      </button>
                    </div>
                    {/* </Form> */}

                    {/* <RangePicker
                      defaultValue={[
                        moment(eventDetails.startTime, "HH:mm"),
                        moment(eventDetails.endTime, "HH:mm"),
                      ]}
                      onChange={handleTimeChange}
                      format="HH:mm"
                    /> */}
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <div
            className="d-flex flex-column align-items-center justify-content-center text-center fw-light text-1"
            style={{ minHeight: "40vh" }}
          >
            <img src="./img/email.png" alt="" height={45} width={45} />
            <div>No Data</div>
          </div>
        </>
      )}
    </>
  );
}

export default EventCalendarTable;
