import  axios from "axios";
import baseurl from ".";
import { HttpClient } from "../server/client/http";

export const LoginUser=async (user)=>{
     console.log("apicalls_User.js_Loginapi")
     debugger
   try{
        const response=await axios.post(`${process.env.REACT_APP_URL}/login`,user);
        //console.log(response);
        return response.data;
   }
   catch(error)
   {
        return error;
   }

};






export const RegisterUser=async (user)=>{
    try{
         const response=await axios.post(`${baseurl}/register`,user);
         return response.data;
    }
    catch(error)
    {
         return error.response;
    }
 
 };



 export const AnnouncementUser=async (user)=>{
    // console.log(user)
     try{
          const response=await HttpClient.post(`/teacher/announcement`,user);
          return response.data;
     }
     catch(error)
     {
          return error.response;
     }
  
  };


export const getAnnouncementUser=async (data)=>{
     try{
          //console.log(data,".......data")
          const response = await HttpClient.get(`/announcement/read`, {
                 id:data?.id,role:data?.role
           });
          return response.data;
     }
     catch(error)
     {
          return error.response;
     }

}


//get student of particular teacher
export const getStudentRouter=async(id)=>{
     console.log(id);
     try{
          const response=await HttpClient.get(`${baseurl}/student/read`,{
               id:id
          });
         // console.log(response)
          return response.data;

     }catch(err){
          return err.response.data
     }
}


//update student of a particular teacher
export const updateStudentRouter=async(data)=>{
     //console.log(id);
     try{
          const response=await HttpClient.put(`/student/edit`,
          data
          );
          //console.log(response)
          return response.data;

     }catch(err){
          return err.response.data
     }
}


export const OtpUser=async (email)=>{
     //console.log(user)
     try{
          const response=await HttpClient.post(`/user/forgetPassword/sendOTP`,email);
          return response.data;
     }
     catch(error)
     {
          return error.response;
     }
  
  };


export const ChangePassword=async (data)=>{
     //console.log(user)
     try{
          const response=await HttpClient.put(`/passwordChange`,data);
          return response.data;
     }
     catch(error)
     {
          return error.response;
     }
  
  };





export const getStudentBatchRouter=async(data)=>{
     //console.log(id);
     try{
          const response=await HttpClient.get(`/student/read/AttendenceRecord/AllStudent`,{
               id:data.id,batch:data.batch,date:data.date
          });
          console.log(response)
          return response.data;

     }catch(err){
          return err.response.data
     }
}



export const getTeacherBatchRouter=async(data)=>{
     //console.log(id);
     try{
          const response=await HttpClient.get(`/teacher/read/batch`,{
               id:data.id
          });
          // console.log(response)
          return response.data;

     }catch(err){
          return err.response.data
     }
}



export const updateTeacherBatchRouter=async (data)=>{
     debugger

     console.log(data)
     try{
          const response=await HttpClient.put(`/teacher/update/batch`,data);
          return response;
     }
     catch(error)
     {
          return error.response;
     }
  
  };
