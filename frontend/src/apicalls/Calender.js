import axios from "axios";
import baseurl from ".";
import { toast } from "react-toastify";
import { HttpClient } from "../server/client/http";

export const AddNewCalenderRouter = async (calenderData, cb) => {
  try {
    //debugger
    const response = await HttpClient.post(`/event/add`, calenderData);
    console.log(response, "response")

    return response;
  } catch (error) {
    console.log(error, "err")
    // toast.error(error.response.data.message)
    // cb();
    return toast.error(error.response.data.message);
  }
};

export const getCalendertRouter = async (id) => {
  //console.log(id);
  try {
    const response = await HttpClient.get(`/event/read`, {
       id ,
    });
   // console.log(response, "llaa");
    return response.data;
  } catch (err) {
    return err.response.data;
  }
};


export const updateCalendar = (calenderData, cb, id) => async (dispatch) => {
  try {
    debugger;
    const response = await HttpClient.put(`/event/update/:${id}`, calenderData);
    console.log(response, "response")

    if (response?.data?.success) {
    dispatch(getCalendertRouter())
    cb();
    }
    return response;
  } catch (error) {
    console.log(error, "err")
    // toast.error(error.response.data.message)
    // cb();
    return toast.error(error.response.data.error);
  }
};



