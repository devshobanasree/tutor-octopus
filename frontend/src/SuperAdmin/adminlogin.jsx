import React, { useState } from "react";
import { HttpClient } from "../server/client/http";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminLogin = () => {
  const navigate=useNavigate();
  const [loading,setLoading]=useState(false);
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setErrors({ ...errors, [name]: "" }); // Clear errors as user types
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formValues.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formValues.email)
    ) {
      newErrors.email = "Invalid email format.";
    }

    // Password validation
    if (!formValues.password.trim()) {
      newErrors.password = "Password is required.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    //debugger
   
    e.preventDefault();
    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors); // Set errors if validation fails
    } else {
     // console.log("Form submitted:", formValues);
     // debugger
     setLoading(true);
      const response=await HttpClient.post(`/login`,{...formValues,role:'superAdmin'});
     
      if(response?.data?.success===true){
        sessionStorage.setItem("token", response?.data?.data?.token);
        sessionStorage.setItem("refreshToken", response?.data?.data?.refToken);
        sessionStorage.setItem("userId", response?.data?.data?.id);
        sessionStorage.setItem("firstName", response?.data?.data?.firstName);
        sessionStorage.setItem("lastName", response?.data?.data?.lastName);
        navigate('/adminhome')
      }
      else if(response?.data?.success===false){
        
        toast.error(response?.data?.message)
        
      }
      setLoading(false);
      // Proceed with login API call or further actions
    }
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center vh-100"
      style={{ backgroundColor: "#f9f4f2" }}
    >
      <div className="row w-100">
        <div
          className="col-md-6 d-flex flex-column justify-content-center px-5"
          style={{ maxWidth: "500px", margin: "auto" }}
        >
          <img
            src="/Imgs/super-admin (2).png"
            alt="Logo"
            style={{ marginBottom: "20px", width: "100px" }}
          />
          <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>SUPER ADMIN</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formValues.email}
                onChange={handleChange}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className={`form-control ${
                  errors.password ? "is-invalid" : ""
                }`}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formValues.password}
                onChange={handleChange}
              />
              {errors.password && (
                <div className="invalid-feedback">{errors.password}</div>
              )}
            </div>
            <div className="d-flex justify-content-between mb-3">
              <a href="#" style={{ textDecoration: "none", color: "#007bff" }}>
                Forget Password?
              </a>
            </div>
           {
            loading===false?
            <button
            type="submit"
            className="btn btn-primary w-100"
            style={{ height: "50px", fontWeight: "bold" }}
          >
            Log in
          </button>
          :
                <div class="spinner-border" role="status">
                  <span class="sr-only"></span>
                </div>
           }
          </form>
        </div>
        <div
          className="col-md-6 d-none d-md-block"
          style={{
            display: window.innerWidth < 426 ? "none" : "block",
          }}
        >
          <img
            src="/Imgs/super-admin (1).png"
            alt="Admin Illustration"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "500px",
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
