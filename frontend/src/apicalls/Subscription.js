import axios from "axios";
import baseurl from ".";
import { toast } from "react-toastify";
import { HttpClient } from "../server/client/http";





export const updateSubscription = async (data) => {
    const token = sessionStorage.getItem("token");
  
    try {
      const response = await HttpClient.patch(`${baseurl}/subscription/update`, data,
      );
      //console.log(response, "quizes");
  
      return response.data.data;
    } catch (error) {
      return error.message;
    }
  };