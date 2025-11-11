import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const VerifyEmail = () => {
    const [status, setStatus] = useState({
        loading: true,
        message: "",
        success: false,
    });
    const navigate=useNavigate();

    // Get token from URL
    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get("token");

    useEffect(() => {
        const verifyEmail = async () => {
            try {
                const response = await axios.get(
                    `${process.env.REACT_APP_URL}/verify`,
                    {
                        params:{token:token}
                    }
                );
                setStatus({
                    loading: false,
                    message: response.data.message,
                    success: response.data.success,
                });
                //navigate('/login');

            } catch (error) {
                setStatus({
                    loading: false,
                    message: error.response?.data?.message || "Something went wrong",
                    success: false,
                });
            }
        };

        if (token) verifyEmail();
    }, [token]);

    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
        {status.loading ? (
            <h2 className="fs-2 fw-bold text-center">Verifying your email...</h2>
        ) : (
            <div
                className={`p-4 rounded shadow-lg ${
                    status.success ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"
                }`}
            >
                <h2 className="fs-4 fw-bold text-center">{status.message}</h2>
            </div>
        )}
    </div>
    
    );
};

export default VerifyEmail;
