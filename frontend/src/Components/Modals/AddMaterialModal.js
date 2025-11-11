// import React, { useEffect, useState } from "react";
// import CloudinaryUploadWidget from "../UploadImage";
// import { Button, Form, Modal, Select } from "antd";
// import { addMaterial, getMaterialTableData } from "../../redux/onlineMaterialSlice";
// import { userId } from "../../utils/constants.utils";
// import { toast } from "react-toastify";
// import { useDispatch } from "react-redux";
// import Lazyloading from "../../BackendComp/Lazy";
// import uploadImageOnCloudinary from "../uploadImages2";

// const AddMaterialModal = (props) => {
//   const { setModalOpen, handleCancel, addSiteInClient } = props;
     
//   const [fileList, setFileList] = useState([]);
//   const [selectedBatch, setSelectedBatch] = useState();
//   const [batch, setBatch] = useState([]);
//   const[loading,setLoading]=useState(false);
//   console.log(batch, "bbcc");
//   useEffect(() => {
//     const newset = Array.from(
//       new Set(JSON.parse(sessionStorage.getItem("batch")))
//     );

//     let options = newset.map((item) => ({ label: item, value: item }));
//     // console.log(newset, "newset");
//     // if (newset.length > 0) {
//     setBatch(options);
//     // }
//   }, []);
//   const handleOk = () => {
//     handleSubmit();
     
//   };
// //   const handleCancel = () => {
// //     isModalOpen(false);
// //   };

//   const dispatch = useDispatch();
//   const uploadPhoto = (url, questionIndex) => {
//     // formDatanew.questions[questionIndex].question.image = url;
//     console.log("url", url);
//     setMaterialData({ ...materialData, fileUrl: url });
//   };

//   const [materialData, setMaterialData] = useState({
//     batch: null,
//     fileUrl: null,
//     userId: userId,
//   });



 

//   const onchange = (v) => {
//     setMaterialData({ ...materialData, batch: v });
//   };
//   const handleSubmit = () => {
   
//      if( !materialData.batch){
//         toast.error("Select a Batch");
//         return;  
//     }
//     else  if (!materialData.fileUrl) {
//         toast.error("Upload a File or Link");
//         return;
//       }
//     let data = { ...materialData,userId:sessionStorage.getItem('userId')};
//     addMaterial(data, (error, response) => {
//       if (error) {
//         console.error(error);
//         return;
//       }
//       if (response?.success) {
//         setMaterialData({
//           batch: null,
//           fileUrl: null,
//           userId: userId,
//         });
//         setSelectedBatch(null);
//         setFileList([]);
//         handleCancel();
//         dispatch(getMaterialTableData())
//       }

//       console.log(response, "lll");
//     });
//   };

//   const getMatData = () => {
//     dispatch(getMaterialTableData());
//   };
//   useEffect(() => {
//     getMatData();
//   }, []);
//   return (
//     <Form
//     name="validate_other"
//     onFinish={handleSubmit}
//     initialValues={{
//       "input-number": 3,
//       "checkbox-group": ["A", "B"],
//       rate: 3.5,
//       "color-picker": null,
//     }}
//     style={
//       {
//         // maxWidth: 600,
//       }
//     }
//   >
//     <Modal
//       title=""
//       open={setModalOpen}
//       // onOk={handleOk}
//       onCancel={handleCancel}
//       width={800}
//       footer={
//         <>
//           <Button
//             onClick={handleCancel}
//             primary
//             className="me-2 cancelBtn"
//             style={{}}
//           >
//             Cancel
//           </Button>
//           <Button type="primary" onClick={handleOk} htmlType="submit">
//             Add
//           </Button>
//         </>
//       }
//     >
//       <div className="row mt-3">
//         <div className="col-md-6">
//           <label className="">
//             Batch
//             <span> *</span>
//           </label>
//           <Form.Item
//             rules={[
//               {
//                 required: true,
//                 message: "Enter Batch!",
//               },
//             ]}
//             label=""
//             name="Select Website"
//             style={{ marginBottom: "0" }}
//           >
//             <Select
//               // defaultValue="lucy"
//               placeholder={"Select Batch"}
//               style={{ width: "100%", height: "38px" }}
//               onChange={onchange}
//               value={selectedBatch}
//               options={batch}
//               className={`me-1 `}
//             />
//           </Form.Item>
//           <Form.Item
//             rules={[
//               {
//                 required: true,
//                 message: "Enter Title!",
//               },
//             ]}
//             label=""
//             name="Select Website"
//             style={{ marginBottom: "0" }}
//           >
//             <Select
//               // defaultValue="lucy"
//               placeholder={"Select Batch"}
//               style={{ width: "100%", height: "38px" }}
//               onChange={onchange}
//               value={selectedBatch}
//               options={batch}
//               className={`me-1 `}
//             />
//           </Form.Item>
//         </div>
//         <div className="col-md-6">
//           <label className=""></label>
          
//           {
//             loading===false ?
//             <input
//               id="course-image-upload"
//               type="file"
//               accept="image/png, image/jpeg"
//               className="btn btn-primary d-flex align-items-center"
//               onChange={(e) => getImageUrl(e)}
//             />:
//             <Lazyloading/>
//           }
//         </div>
//       </div>
//     </Modal>
//   </Form>
//   );
// };

// export default AddMaterialModal;

import React, { useState } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import uploadImageOnCloudinary from "../uploadImages2";

const AddMaterialModal = ({ show, handleClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null,
  });
  const [error, setError] = useState("");

  const allowedFormats = ["application/pdf", "application/msword", "image/png", "image/jpeg"];
  const maxFileSize = 50 * 1024 * 1024; // 50MB in bytes

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange =async (e) => {
    const file =await uploadImageOnCloudinary(e);
   // console.log(file,".......file");

    if (file) {
      if (!allowedFormats.includes(e.target.files[0].type)) {
        setError("Invalid file format. Only PDF, DOC, PNG, and JPEG are allowed.");
        return;
      }
      if (file.size > maxFileSize) {
        setError("File size exceeds 50MB limit.");
        return;
      }

      setError("");
      
      setFormData({ ...formData, file });
    }
  };




  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.file) {
      setError("All fields are required.");
      return;
    }

    //debugger;
    const url = await uploadImageOnCloudinary(formData.file);
    //upload....
    console.log(url,"........")

    console.log("Form Data:", formData);
    handleClose(); // Close modal after submission
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Upload Document</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter title"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter description"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Upload Document (Max: 50MB)</Form.Label>
            <Form.Control type="file" accept=".pdf,.doc,.png,.jpeg" onChange={handleFileChange} required />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Upload
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddMaterialModal ;

