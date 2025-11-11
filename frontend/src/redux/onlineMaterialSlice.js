import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";
import baseurl from "../apicalls";
import { HttpClient } from "../server/client/http";

const initialState = {
  materialData: [],
  // ticketDetails: [],
};

const id = sessionStorage.getItem("userId");

const onlineMaterialSlice = createSlice({
  name: "support",
  initialState,
  reducers: {
    setMaterialData: (state, action) => {
      state.materialData = action.payload;
    },
    //   setTicketDetails: (state, action) => {
    //     state.ticketDetails = action.payload;
    //   },
  },
});

export const addMaterial = async (data, callback) => {
  try {
    const response = await HttpClient.post(`/OnlineResource/create`, data);
    if (response?.data?.success) {
      toast(response?.data?.message);
      callback(null, response.data);
    } else if (response.status === 403) {
      toast('User not authorized');
      callback('User not authorized', null);
    }
  } catch (error) {
    toast(error.message);
    callback(error.message, null);
  }
};

export const getMaterialTableData = () => async (dispatch) => {
  try {
    //debugger;
    const response = await HttpClient.get(`/OnlineResource/read`, {
        userId: sessionStorage.getItem('userId'),
    });
    console.log(response, "resss");
    if (response?.data?.success) {
      // toast(response?.data?.message);
      dispatch(setMaterialData(response?.data?.data));
      //console.log(response, "dddd");
    }

    if (response.status === 403) {
      toast.error("User not authorized");
    }

    return response.data;
  } catch (error) {
    return error.message;
  }
};

// Action creators are generated for each case reducer function
export const { setMaterialData } = onlineMaterialSlice.actions;
// export const studentDetails = (state) => state.student;

export default onlineMaterialSlice.reducer;
