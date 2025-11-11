import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";
import baseurl from "../apicalls";

const initialState = {
  calendarData: [],
  eventDetails: [],
  singleEvent: {},
  studentEvents: [],
  // ticketDetails: [],
};

const id = sessionStorage.getItem("userId");

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
     
    setEventDetails: (state, action) => {
      state.eventDetails = action.payload;
    },
    setSingleEvent: (state, action) => {
      state.singleEvent = action.payload;
    },
    setStudentEvents: (state, action) => {
      state.studentEvents = action.payload;
    },
  },
});

// export const AddNewCalenderRouter = async (calenderData, cb) => {
//   try {
//     const response = await axios.post(`${baseurl}/event/add`, calenderData);
//     console.log(response, "response");

//     return response;
//   } catch (error) {
//     console.log(error, "err");
    // toast.error(error.response.data.message)
    // cb();
//     return toast.error(error.response.data.error);
//   }
// };

// export const getCalendertRouter = () => async (dispatch) => {
//   console.log(id);
//   try {
//     const response = await axios.get(`${baseurl}/event/read`, {
//       params: { id },
//     });
//     if (response?.data?.success) {
//       dispatch(setEventDetails(response.data.data));
//     } 
    //   dispatch(setEventDetails(response.data.data));
    //   return response.data;
//   } catch (err) {
//     return err.response.data;
//   }
// };

export const getCalenderEvent = (id, callback) => async (dispatch) => {
  try {
    console.log("single event id -------------", id);
    const response = await axios.get(`${baseurl}/event/read/${id}`);
    console.log(response, "response-------------");
    if (response?.data?.success) {
      dispatch(setSingleEvent(response?.data?.data));
      callback(response?.data?.data)
    }
  } catch (err) {
    return err.response.data;
  }
};

export const getStudentsCalender = (id) => async (dispatch) => {
  try {
    console.log("students-events", id);
    const response = await axios.get(`${baseurl}/event/studentRead/${id}`);
    console.log(response, "nm");
    if (response?.data?.success) {
      dispatch(setStudentEvents(response?.data?.data));
      console.log(response?.data, "kk");
    }
  } catch (err) {
    return err.response.data;
  }
};



 
export const { setEventDetails, setSingleEvent, setStudentEvents } =
  calendarSlice.actions;
// export const studentDetails = (state) => state.student;

export default calendarSlice.reducer;
