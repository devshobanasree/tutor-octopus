import axios from "axios";
import baseurl from ".";
import { HttpClient } from "../server/client/http";


export const ReadTrasaction = async (data) => {
    const token = sessionStorage.getItem("token");
  
    try {
      const response = await HttpClient.get(`/Transaction`, {
       teacherId: data.teacherId,
      });
      //console.log(response, "quizes");
      if (response.status === 210) {
        //toast("User not authorized!");
      }
  
      return response.data;
    } catch (error) {
      return error.message;
    }
  };


  export const CreateTrasaction = async (data) => {
    const token = sessionStorage.getItem("token");
  
    try {
      const response = await HttpClient.post(`/Transaction`, data,{
        headers: {
          authorization: token,
        },
      });
      console.log(response, "quizes");
      if (response.status === 210) {
        //toast("User not authorized!");
      }
  
      return response.data.data;
    } catch (error) {
      return error.message;
    }
  };