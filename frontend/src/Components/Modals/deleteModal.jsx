import React, { useState } from 'react'

const deleteModal = (handleConfirm,message) => {
    const [show,setShow]=useState(false);
    const handleClose=()=>{
        setShow(false);
    }
  return (
    <>
     <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Logout</Modal.Title>
          </Modal.Header>
          <Modal.Body>Are you sure you want to {message}</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              No
            </Button>
            <Button variant="primary" onClick={handleConfirm}>
              Yes
            </Button>
          </Modal.Footer>
        </Modal>
    
    </>
  )
}

export default deleteModal