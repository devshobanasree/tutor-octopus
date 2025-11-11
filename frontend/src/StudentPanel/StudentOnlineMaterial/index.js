import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import { HttpClient } from "../../server/client/http";

const documents = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn the fundamentals of React and how components work.",
    link: "#",
  },
  {
    id: 2,
    title: "JavaScript Essentials",
    description: "Master JavaScript concepts with hands-on examples.",
    link: "#",
  },
  {
    id: 3,
    title: "Bootstrap Guide",
    description: "Understand how to use Bootstrap to style web applications.",
    link: "#",
  },
];

const StudentOnlineMaterial = () => {


    const [documents,setDocuments]=useState();

    const getResourseData = async () => {
      try {
       // debugger
        const resource = await HttpClient.get("/OnlineResource/read");
        if (resource.status === 200) setDocuments(resource?.data?.data[0]?.resources);
      } catch (err) {
        toast.error(err?.data?.message || "internal server error");
      }
    }

    useEffect(()=>{
        getResourseData();
    },[])
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">📂 Shared Documents</h2>
      <div className="row">
        {documents?.map((doc) => (
          <div key={doc?.id} className="col-md-4 col-sm-6 mb-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title">{doc?.title}</h5>
                <p className="card-text">{doc?.description}</p>
                <a href='http://res.cloudinary.com/defgskoxv/image/upload/v1738580270/Tutor/cjgy25ebd2tc6btp1vcz.png' target='_blank' className="btn btn-primary w-100">
                  View Document
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentOnlineMaterial;
