import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import 'bootstrap/dist/css/bootstrap.min.css';
import uploadImageOnCloudinary from '../../Components/uploadImages2';
import { HttpClient } from '../../server/client/http';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AssignmentForm = () => {
    const [questionDocument,setquestionDocument]=useState();
    const navigate=useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({});


  const handleFileChange=async (e)=>{
    let url=await uploadImageOnCloudinary(e);
    if(url){
        setquestionDocument(url);
    }
  }

  const onSubmit = async(data) => {


    console.log({...data,questionDocument:questionDocument});
    try{
        const response=await HttpClient.post('/assignment/create',{...data,questionDocument:questionDocument});
    if(response?.status===200){
        toast.success('assignment submitted successfully');
        navigate('/Assignment')
    }

    }catch(err){
        toast.error(err.response.data.message||"internal server error. please try later")

    }
  };

  return (
    <div className="container mt-5">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-light p-5 shadow rounded">
        <div className="row mb-3">
          <div className="col-md-6">
            <label htmlFor="title" className="form-label">Assignment Title</label>
            <input
              id="title"
              type="text"
              className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              {...register('title', { required: 'Assignment title is required' })}
            />
            {errors.title && <div className="invalid-feedback">{errors.title.message}</div>}
          </div>
          <div className="col-md-6">
            <label htmlFor="deadLine" className="form-label">DeadLine</label>
            <input
              id="deadLine"
              type="date"
              className={`form-control ${errors.deadLine ? 'is-invalid' : ''}`}
              {...register('deadLine', { required: 'Deadline is required' })}
            />
            {errors.deadLine && <div className="invalid-feedback">{errors.deadLine.message}</div>}
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label htmlFor="assignment" className="form-label">Upload Assignment (PDF only)</label>
            <input
              id="assignment"
              type="file"
               accept=".pdf, .doc, .docx"
              className={`form-control ${errors.assignment ? 'is-invalid' : ''}`}
              {...register('questionDocumentF', { required: 'Assignment file is required' })}
              onChange={(e) => handleFileChange(e)}
              required
            />
            {errors.assignment && <div className="invalid-feedback">{errors.assignment.message}</div>}
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-12">
            <label htmlFor="description" className="form-label">Assignment Description</label>
            <textarea
              id="description"
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
              {...register('description', { required: 'Description is required' })}
            ></textarea>
            {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-12">
            <label className="form-label">Batch Selection</label>
            {
              JSON.parse(sessionStorage.getItem('batch'))?.map((item)=>(
                <div className="form-check">
              <input
                type="checkbox"
                id={item}
                className="form-check-input"
                {...register('batch')}
                value={item}
              />
              <label htmlFor={item} className="form-check-label">{item}</label>
            </div>
              ))
            }
            
            
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-100">Submit</button>
      </form>
    </div>
  );
};

export default AssignmentForm;
