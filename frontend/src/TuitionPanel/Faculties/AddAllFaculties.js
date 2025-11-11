import React, { useCallback, useEffect, useState } from "react";

import { Button, Card, Col, Container, Form, Modal } from "react-bootstrap";
import { useForm, useFieldArray } from "react-hook-form";
import Footer from "../../Footer";
import Header from "../../Header";
import AddFaculties from "./AddFaculties";
import "./AddFaculties.css";
import viewIcon from "../../../src/assets/view.svg";
import editIcon from "../../../src/assets/edit.svg";
import deleteIcon from "../../../src/assets/delete-red.svg";
import axios from "axios";
import { toast } from "react-toastify";
import Lazyloading from "../../BackendComp/Lazy";
import { fireEvent } from "@testing-library/react";
import CardsContainer from "./Facultiescard";
import { HttpClient } from "../../server/client/http";

const AddAllFaculties = () => {
  const [editModal, setEditModal] = useState(false);
  const [tutorIndex, setTutorIndex] = useState(-1);
  const [viewModal, setViewModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [tutorList, setTutorList] = useState([]);
  const [loading, setloading] = useState(false);
  const [show, setShow] = useState(false);
  const [currentSubject,setcurrentSubject]=useState();

  const { register, handleSubmit, control, setValue, reset } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      businessType: "institute-tutor",
      businessName: "Bada_Business",
      subscriptionType: "Platinum",
      batchDetails: [{ batchname: "", subject: [""], class: "" }],
      availableModule: [
        { module: "attendance", status: false },
        { module: "calendar/event", status: false },
        { module: "quiz", status: false },
        { module: "Exam", status: false },
        { module: "online resource", status: false },
        { module: "Expense & revenue", status: false },
        { module: "announcement", status: false },
      ],
      instituteId: sessionStorage.getItem("userId"),
    },
  });

  const { fields: batchDetailsFields, append: appendBatchDetail } =
    useFieldArray({
      control,
      name: "batchDetails",
    });

  const { fields: availableModulesFields } = useFieldArray({
    control,
    name: "availableModule",
  });

  const onSubmit = async (data) => {
    try {
      debugger
      setloading(true);
      const response = await HttpClient.post(
        `/institute/addFaculty`,
        {
          data,
        }
      );
      setShow(false)
      setloading(false);
      //console.log("Upgrade Successful:", response.data);
      if (response?.data?.success === true) {
        toast.success("Tutor added successfully");
        getAllTutor()
        reset();
      }
    } catch (error) {
      console.error("Error upgrading plan:", error);
      toast.info(error?.response?.data?.message);
    }
  };

  const handleCheckboxChange = (index) => (e) => {
    setValue(`availableModule.${index}.status`, e.target.checked);
  };

  const getAllTutor = async () => {
    setloading(true);
    try {
      const response = await HttpClient.get(
        `/institute/getFaculty`,
        { instituteId: sessionStorage.getItem("userId") },
      );

      if (response?.status == 200) {
        setloading(false);
        setTutorList(response?.data);
      }
    } catch (err) {
      toast.info(err.message);
    }

    //console.log(response?.data);
  };

  const viewFaculty = (e, index) => {
    //debugger;
    setViewModal(true);
    setTutorIndex(index);
  };

  const handleConfirmDeleteFaculty = async (index) => {
    try {
      let data = { id: index };
      const response = await HttpClient.delete(
        `/institute/deleteFaculty`,
        { data }
      );
      if (response?.status == 200) {
        toast.info("tutor deleted");
        getAllTutor();
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleClose = () => {
    setShow(false);
    setDeleteModal(false);
    setEditModal(false);
    setViewModal(false);
    setTutorIndex(-1);
  };

  useEffect(() => {
    getAllTutor();
  }, []);

  const handleShow = () => setShow(true);
  const editFaculty = () => setEditModal(true);
  const deleteFaculty = (e, index) => {
    setTutorIndex(index);
    setDeleteModal(true);
  };

  return (
    <>
      <div>
        {/* <Header /> */}
        <div className=" d-flex justify-content-end mb-2">
          <Button
            className="btn-theme-primary mb-2"
            type="button"
            onClick={handleShow}
          >
            Add Faculty
          </Button>
        </div>
        {loading === true ? (
          <Lazyloading />
        ) : (
          <CardsContainer 
  tutorList={tutorList} 
  viewFaculty={viewFaculty} 
  editFaculty={editFaculty} 
  deleteFaculty={deleteFaculty} 
/>
        )}
        <div
          style={{
            margin: "0 -12px 0 -12px",
          }}
        >
          <Footer />
        </div>
      </div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Faculty</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container mt-4">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label">First Name</label>
                <input
                  className="form-control"
                  {...register("firstName")}
                  placeholder="John"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Last Name</label>
                <input
                  className="form-control"
                  {...register("lastName")}
                  placeholder="Doe"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  {...register("email")}
                  placeholder="email@example.com"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  {...register("password")}
                  placeholder="Enter password"
                />
              </div>

              <h4>Batch Details</h4>
              {batchDetailsFields.map((item, index) => (
                <div key={index} className="mb-3">
                  <label className="form-label">Batch Name</label>
                  <select
                   {...register(`batchDetails.${index}.batchname`, {
                    onChange: (event) => {
                     // debugger
                      let Batches=JSON.parse(sessionStorage.getItem('batchDetails'));
                      Batches=Batches.filter((item)=>item.batchname===event.target.value);
                     
                      setcurrentSubject(Batches[0].subject);
                    },
                  })}
                    className="form-control"
                   // {...register(`batchDetails.${index}.batchname`)}
                  >
                    <option selected disabled value="">
                      Select Batch
                    </option>
                    {JSON.parse(sessionStorage.getItem("batch")).length ? (
                      JSON.parse(sessionStorage.getItem("batch")).map(
                        (item) => (
                          <>
                            <option value={item}>{item}</option>
                          </>
                        )
                      )
                    ) : (
                      <>
                        <p>you need to add batch first</p>
                      </>
                    )}
                  </select>

                  <div className="form-group">
                  {currentSubject?.map((item, idx) => (
  <div key={idx} className="form-check">
    <input
      type="checkbox"
      id={`subject-${index}-${idx}`}
      className="form-check-input"
      value={item}
      {...register(`batchDetails.${index}.subject`, {
        setValueAs: (value) => value.filter((val) => val) // Only store truthy values
      })}
    />
    <label className="form-check-label" htmlFor={`subject-${index}-${idx}`}>
      {item}
    </label>
  </div>
))}

</div>

                  <label className="form-label mt-2">Class</label>
                  <input
                    className="form-control"
                    {...register(`batchDetails.${index}.class`)}
                    placeholder="Class"
                  />
                  <button
                    type="button"
                    className="btn btn-secondary mt-2"
                    onClick={() =>
                      appendBatchDetail({
                        batchname: "",
                        subject: [""],
                        class: "",
                      })
                    }
                  >
                    Add Another Batch
                  </button>
                </div>
              ))}

              <h4 className="mt-4"> Module allowed</h4>
              {availableModulesFields.map((module, index) => (
                <div key={module.id} className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`module-${index}`}
                    onChange={handleCheckboxChange(index)} // Uses event to update the state
                  />
                  <label
                    className="form-check-label"
                    htmlFor={`module-${index}`}
                  >
                    {module.module}
                  </label>
                </div>
              ))}

              {/* <div className="mb-3">
                <label className="form-label">Avatar URL</label>
                <input
                  className="form-control"
                  {...register("avatar")}
                  placeholder="Avatar URL"
                />
              </div> */}

              <button type="submit" className="btn btn-primary mt-2">
                Submit
              </button>
            </form>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal show={viewModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>View Faculty</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container mt-4">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  defaultValue={
                    tutorIndex == -1
                      ? "..."
                      : tutorList.at(tutorIndex)?.firstName
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Last Name</label>
                <input
                  defaultValue={
                    tutorIndex == -1
                      ? "..."
                      : tutorList.at(tutorIndex)?.lastName
                  }
                  className="form-control"
                  placeholder="Doe"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  defaultValue={
                    tutorIndex == -1 ? "..." : tutorList.at(tutorIndex)?.email
                  }
                  className="form-control"
                  placeholder="email@example.com"
                />
              </div>

              <h4>Batch Details</h4>
              {tutorList
                .at(tutorIndex)
                ?.batchDetails.map((batchDetails, index) => (
                  <div key={index} className="mb-3">
                    <label className="form-label">Batch Name</label>
                    <select className="form-control">
                      <option disabled value="">
                        Select Batch
                      </option>
                      {JSON.parse(sessionStorage.getItem("batch")).length ? (
                        JSON.parse(sessionStorage.getItem("batch")).map(
                          (item) => (
                            <>
                              <option
                                selected={batchDetails?.batchname}
                                value={item}
                              >
                                {item}
                              </option>
                            </>
                          )
                        )
                      ) : (
                        <>
                          <p>you need to add batch first</p>
                        </>
                      )}
                    </select>

                    <label className="form-label mt-2">Subjects</label>
                    <input
                      value={batchDetails?.subject}
                      className="form-control"
                      placeholder="Subject 1"
                    />
                    <label className="form-label mt-2">Class</label>
                    <input
                      value={batchDetails?.class}
                      className="form-control"
                      {...register(`batchDetails.${index}.class`)}
                      placeholder="Class"
                    />
                    <button
                      type="button"
                      className="btn btn-secondary mt-2"
                      onClick={() =>
                        appendBatchDetail({
                          batchname: "",
                          subject: [""],
                          class: "",
                        })
                      }
                    >
                      Add Another Batch
                    </button>
                  </div>
                ))}

              <h4 className="mt-4"> Module allowed</h4>
              {tutorList
                .at(tutorIndex)
                ?.availableModules.map((module, index) => (
                  <div key={module.id} className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={module._id}
                      checked={module?.status}
                      onChange={handleCheckboxChange(index)} // Uses event to update the state
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`module-${index}`}
                    >
                      {module.module}
                    </label>
                  </div>
                ))}

              {/* <div className="mb-3">
                <label className="form-label">Avatar URL</label>
                <input
                  className="form-control"
                  {...register("avatar")}
                  placeholder="Avatar URL"
                />
              </div> */}

              <button type="submit" className="btn btn-primary mt-2">
                Submit
              </button>
            </form>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={deleteModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Delete this Faculty</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this Faculty?</Modal.Body>
        <Modal.Footer>
          <Button
            variant="primary"
            className="btn btn-danger"
            onClick={() =>
              handleConfirmDeleteFaculty(tutorList?.at(tutorIndex)._id)
            }
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddAllFaculties;
