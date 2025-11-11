import axios from "axios";
import baseurl from ".";
import { HttpClient } from "../server/client/http";

  export const AddNewBatchDetails = async (data) => {
    try {
      const response = await HttpClient.post(`/batch/add`, data);
  
      return response.data;
    } catch (error) {
      return error.message;
    }
  };