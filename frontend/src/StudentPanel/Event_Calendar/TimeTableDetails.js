import React, { useEffect, useState } from "react";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./Event_Calendar.css";
import { Card, Form } from "react-bootstrap";
import { getStudentsCalender } from "../../redux/calendarSlice";
import { useDispatch, useSelector } from "react-redux";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";

const TimeTableDetals = () => {
  // const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => {
    const savedDate = localStorage.getItem("selectedDate");
    return savedDate ? new Date(savedDate) : null;
  });
  const savedDate = localStorage.getItem("selectedDate");

  console.log(new Date(savedDate),"sveddta" );

  const dispatch = useDispatch();
  const localizer = momentLocalizer(moment);

  console.log(selectedDate, "llqq");

  const handleSelectSlot = (slotInfo) => {
    // setShowModal(true);
    // setSelectedDate(slotInfo.start);
    // setSelectEvent(null);
  };
  const getCalenders = () => {
    dispatch(getStudentsCalender(sessionStorage.getItem("userId")));
  };

  useEffect(() => {
    getCalenders();
  }, []);

  useEffect(() => {
    if (selectedDate) {
      localStorage.setItem("selectedDate", selectedDate);
    }
  }, [selectedDate]);

  const eventsData = useSelector((state) => state?.calendar?.studentEvents);

  console.log(eventsData, "hhdata");

  const extractDateFromUrl = () => {
    const url = window.location.pathname; // e.g., "/student/timetable-details/13072024"
    const dateString = url.split("/").pop(); // Get the last part of the URL
    if (dateString && dateString.length === 8) {
      const day = dateString.slice(0, 2);
      const month = dateString.slice(2, 4);
      const year = dateString.slice(4, 8);
      return `${day}/${month}/${year}`; // Format as "13/07/2024"
    }
    return null;
  };

  const formattedDate = extractDateFromUrl();

  const listData = eventsData?.filter((item) => {
    return item?.date === formattedDate;
  });

  console.log(listData, "llkkaa");

  const events = listData.map((item) => {
    const [day, month, year] = item?.date.split("/");
    const adjustedMonth = parseInt(month, 10) - 1; // Subtract 1 from the month
    const startHour = item.startTime.split(":")[0];
    const startMinute =
      item.startTime.split(":")[1] === "00"
        ? "0"
        : item.startTime.split(":")[1];
    const endHour = item.endTime.split(":")[0];
    const endMinute =
      item.endTime.split(":")[1] === "00" ? "0" : item.endTime.split(":")[1];

    const startDate = new Date(
      year,
      adjustedMonth,
      day,
      startHour,
      startMinute
    );
    const endDate = new Date(year, adjustedMonth, day, endHour, endMinute);
    console.log(startDate, "startDate");
    console.log(endDate, "endDate");
    return {
      title: item.lesson,
      start: new Date(year, adjustedMonth, day, startHour, startMinute),
      end: new Date(year, adjustedMonth, day, endHour, endMinute),
    };
  });
  console.log(events, "events");

  // const events = [
  //    {
  //     id: 0,
  //     title: 'All Day Event very long title',
  //     start: new Date(2024, 6, 8, 6, 0),
  //     end: new Date(2024, 6, 8, 8, 0),
  //   },
  //   {
  //     id: 2,
  //     title: 'All Day Event very long title',
  //     start: new Date(2024, 6, 6, 9, 0),
  //     end: new Date(2024, 6, 6, 10, 0),
  //   },
  //   {
  //     id: 3,
  //     title: 'All Day Event very long title',
  //     start: new Date(2024, 6, 6, 16, 0),
  //     end: new Date(2024, 6, 6, 18, 0),
  //   }
  // ]
  console.log(
    "nnww",
    listData[0]?.date.split("/").reverse().join(", "),
    ",",
    listData[0]?.startTime.split(":").join(", ")
  );

  useEffect(() => {
    if (listData.length > 0) {
      const [day, month, year] = listData[0]?.date.split("/");
      const adjustedMonth = parseInt(month, 10) - 1; // Subtract 1 from the month
      const firstEventDate = new Date(year, adjustedMonth, day);
      setSelectedDate(firstEventDate);
    }
  }, []);

  // const minTime = new Date();
  // minTime.setHours(9, 0, 0);

  // const maxTime = new Date();
  // maxTime.setHours(22, 0, 0);

  // const formats = {
  //   timeGutterFormat: "HH:mm",
  //   eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
  //     localizer.format(start, "HH:mm", culture) +
  //     " - " +
  //     localizer.format(end, "HH:mm", culture),
  //   agendaTimeRangeFormat: ({ start, end }, culture, localizer) =>
  //     localizer.format(start, "HH:mm", culture) +
  //     " - " +
  //     localizer.format(end, "HH:mm", culture),
  //   dayHeaderFormat: "dddd, DD MMMM",
  //   dayRangeHeaderFormat: ({ start, end }, culture, localizer) =>
  //     localizer.format(start, "DD MMMM", culture) +
  //     " – " +
  //     localizer.format(end, "DD MMMM", culture),
  //   dayFormat: "dddd, DD MMMM",
  // };

  return (
    <div>
      <div
        className="dashboard-header px-md-4"
        style={{ padding: "0px 0px 70px 0px" }}
      >
        <div class="container p-2 rougw" style={{ marginLeft: "20px" }}>
          <div class="row">
            <div class="col-xs-12 col-sm-12 p-3">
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
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ margin: "50px" }}
              selectable={true}
              onSelectSlot={handleSelectSlot}
              // onSelectEvent={handleSelectEvent}
              view={"day"} // Set the view dynamically
              date={selectedDate} // Set the selected date for the calendar
              // min={minTime}
              // max={maxTime}
              // formats={formats}
              step={60}
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default TimeTableDetals;
