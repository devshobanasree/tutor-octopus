import axios from "axios";
import baseurl from ".";
import { toast } from "react-toastify";
import { getMaterialTableData } from "../redux/onlineMaterialSlice";

// export const addMaterial = async (data) => {
//     try {
//       const response = await axios.post(`${baseurl}/OnlineResource/create`, data);
//       if (response?.data?.success) {
//         toast(response?.data?.message);
//         // debugger;
//         getMaterialTableData();
//       }
        
//       if (response.status === 403) {
//         toast("User not authorized");
//       }
  
//       return response.data;
//     } catch (error) {
//       return error.message;
//     }
//   };


  // export const getMaterialTableData = async (dispatch) => {
  //   try {
  //     const response = await axios.get(`${baseurl}/OnlineResource/read`);
  //     if (response?.data?.success) {
  //       // toast(response?.data?.message);
  //       dispatch(setTickets(res?.data));
  //     }
        
  //     if (response.status === 403) {
  //       toast("User not authorized");
  //     }
  
  //     return response.data;
  //   } catch (error) {
  //     return error.message;
  //   }
  // };


  