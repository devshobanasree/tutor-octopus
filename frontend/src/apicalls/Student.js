import axios from "axios";
import baseurl from ".";
import { toast } from "react-toastify";
import { HttpClient } from "../server/client/http";

export const AddNewStudentRouter = async (studentData) => {
 // const token = sessionStorage.getItem("token");
  try {
    const response = await HttpClient.post(`/student/add`, studentData);
    return response.data;
  } catch (error) {
    return error.message;
  }
};

export const DeleteStudentRouter = async (data) => {
  try {
    console.log(data);
    const response = await HttpClient.post(`/student/delete`, data);
    console.log(response);
    return response.data;
  } catch (error) {
    return error.message;
  }
};

export const updateStudentAttendenceRouter = async (data) => {
  try {
    const response = await HttpClient.put(
      `/student/Attendenceupdate`,
      data
    );

    return response.data;
  } catch (err) {
    return err.response.data;
  }
};

export const getStudentRecordBatchRouter = async (data) => {
  //console.log(id);
  try {
    const response = await HttpClient.get(
      `/student/read/AttendenceRecord/AllStudent/RecordButton`,
      {
        id: data.id, batch: data.batch, date: data.date ,
      }
    );
    //console.log(response);
    return response.data;
  } catch (err) {
    return err.message;
  }
};

export const getStudentWithoutBatch = async (id) => {
  //console.log(id);
  try {
    const response = await HttpClient.get(`/student/read/WithoutBatch`, {
       id: id ,
    });
    // console.log(response.data)
    return response.data;
  } catch (err) {
    return err.response.data;
  }
};

export const AddStudentWithoutBatch = async (data) => {
  //console.log(id);
  try {
    const response = await HttpClient.patch(
      `/student/add/WithoutBatch`,
      data
    );
    // console.log(response.data)
    return response.data;
  } catch (err) {
    return err.response.data;
  }
};

export const getStudentReadBatch = async (data) => {
  //console.log(id);
  try {
    const response = await HttpClient.get(`/student/read/Batch`, {
      id: data.id, batch: data.batch ,
    });
    // console.log(response.data)
    return response.data;
  } catch (err) {
    return err.response.data;
  }
};




export const getStudentOneRead = async (data) => {
  //console.log(id);
  try {
    const response = await HttpClient.get(`/student/read/id`, {
       userId: data.userId,
    });
    // console.log(response.data)
    return response.data;
  } catch (err) {
    return err.response.data;
  }
};


