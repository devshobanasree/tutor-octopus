import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import viewIcon from "../../../src/assets/view.svg";
import editIcon from "../../../src/assets/edit.svg";
import deleteIcon from "../../../src/assets/delete-red.svg";

const Card = ({ faculty, index, viewFaculty, editFaculty, deleteFaculty }) => {
  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="card-title">{`${faculty.firstName} ${faculty.lastName}`}</h5>
          <p className="card-text text-muted mb-1 text-bold">Email: <b>{faculty.email}</b></p>
          <p className="card-text text-muted mb-1">No. of batches: <b>{faculty.batch.length}</b></p>
          <p className="card-text text-muted mb-1">Experiance: <b>{10}</b></p>
          <div className="text-center mt-3">
            <img
              src={viewIcon}
              alt="View"
              className="me-2 cursor-pointer"
              onClick={(e) => viewFaculty(e, index)}
              style={{ width: '24px' }}
            />
            <img
              src={editIcon}
              alt="Edit"
              className="me-2 cursor-pointer"
              onClick={() => editFaculty(index)}
              style={{ width: '24px' }}
            />
            <img
              src={deleteIcon}
              alt="Delete"
              className="cursor-pointer"
              onClick={(e) => deleteFaculty(e, index)}
              style={{ width: '24px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const CardsContainer = ({ tutorList, viewFaculty, editFaculty, deleteFaculty }) => {
  return (
    <div className="container py-5">
      <div className="row">
        {tutorList.map((faculty, index) => (
          <Card
            key={index}
            faculty={faculty}
            index={index}
            viewFaculty={viewFaculty}
            editFaculty={editFaculty}
            deleteFaculty={deleteFaculty}
          />
        ))}
      </div>
    </div>
  );
};

export default CardsContainer;
