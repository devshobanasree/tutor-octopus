import axios from "axios";
import baseurl from ".";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { HttpClient } from "../server/client/http";


export const ReadNotification = async (data) => {
    const token = sessionStorage.getItem("token");
   
    
    try {

      
      const response = await HttpClient.get(`/Notification`, {
       studentId: data.userId,notificationLength:sessionStorage.getItem('notificationLength'),
      });
      //console.log(response, "quizes");
      return response.data;
    } catch (error) {
      return error.message;
    }
  };