import axios from "axios";
import baseurl from ".";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { HttpClient } from "../server/client/http";

export const AddQuestionRouter = async (data) => {
  try {
    const response = await HttpClient.post(`/teacher/question/add`, data);

    if (response.status === 403) {
      toast("User not authorized");
    }

    return response.data;
  } catch (error) {
    return error.message;
  }
};

export const ReadQuiz = async (data) => {
  const token = sessionStorage.getItem("token");

  try {
    const response = await HttpClient.get(`/Quiz/read`, {
       userId: data.userId, role: data.role,quizType:data.quizType ,
    });
    return response.data.data;
  } catch (error) {
    return error.message;
  }
};

export const CreateQuiz = async (data) => {
  const token = sessionStorage.getItem("token");
  // const navigate=useNavigate();
  try {
    const response = await HttpClient.post(`/Quiz/create`, data);

    //  RETURN RESPONSE.DATA FROM HERE!!!!!
    return response.data;
  } catch (error) {
    return error.message;
  }
};

export const AddUpdateQuesitons = async (data) => {
  try {
    //THIS WAS A PATCH REQUEST
    const response = await HttpClient.patch(`/Quiz/updateQuestion`, data);
    return response.data;
  } catch (error) {
    return error.response ? error.response.data : "An error occurred";
  }
};

export const deleteQuiz = async (data) => {
  try {
    const response = await HttpClient.post(`/Quiz/deleteQuiz`, data);
    return response.data;
  } catch (error) {
    return error.message;
  }
};

export const submitQuiz = async (data) => {
  try {
    const response = await HttpClient.post(`/Quiz/submitQuiz`, data);
    return response.data;
  } catch (error) {
    return error.message;
  }
};

export const removesubmitQuiz = async (data) => {
  try {
    console.log(data);
    const response = await HttpClient.post(`/Quiz/reallowQuiz`,data);
    return response.data;
  } catch (error) {
    return error.message;
  }
};

//Student-Section for Quiz

export const ReadStudentQuiz = async (data) => {
  const token = sessionStorage.getItem("token");

  try {
    const response = await HttpClient.get(`/Quiz/read`, {
       userId: data.userId, role: data.role ,
    });
    return response.data.data;
  } catch (error) {
    return error.message;
  }
};

export const fetchStudentQuizDetails = async (data) => {
  const token = sessionStorage.getItem("token");
  try {
    const response = await HttpClient.get(`/Quiz/recordQuiz`, {
      quizId: data.quizId, batch: data.batch,managedBy:sessionStorage.getItem('userId') ,
    
    });
    return response.data.data;
  } catch (error) {
    return error.message;
  }
};



export const fetchStudentQuizBatchList = async (data) => {
  const token = sessionStorage.getItem("token");

  try {
    const response = await HttpClient.get(`/Quiz/recordQuiz`, {
    batch: data.batch,managedBy:sessionStorage.getItem('userId') ,
    });
    return response.data.data;
  } catch (error) {
    return error.message;
  }
};



