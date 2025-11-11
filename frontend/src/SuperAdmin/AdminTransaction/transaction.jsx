import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css"; // Custom CSS for additional styling
import { message } from "antd";
import { HttpClient } from "../../server/client/http";

// const transactions = [
//   {
//     email: "pankajs@getraisetechnologies.com",
//     amount: 100,
//     currency: "eur",
//     status: "paid",
//     transactionId: "in_1Qt45VSGoMPFaHdYONHuRi3O",
//     invoice:
//       "https://invoice.stripe.com/i/acct_1PAXkMSGoMPFaHdY/test_YWNjdF8xUEFYa01TR29NUEZhSGRZLF9SbWRNSHJ5d3ZQcmRoellObDFQak45enBaVHV5aXcxLDEzMDMwNjU0Ng0200sYUcjfgU?s=ap",
//     createdAt: "16/02/2025",
//   },
//   {
//     email: "pankajsoni93444@gmail.com",
//     amount: 100,
//     currency: "eur",
//     status: "paid",
//     transactionId: "in_1QsiJfSGoMPFaHdYBfjqrWpX",
//     invoice:
//       "https://invoice.stripe.com/i/acct_1PAXkMSGoMPFaHdY/test_YWNjdF8xUEFYa01TR29NUEZhSGRZLF9SbUdyY0llejU1bVF0T1FsVDVjVmllcXhEVFAwSnhlLDEzMDMwNjU0Ng0200SaIcQRmB?s=ap",
//     createdAt: "15/02/2025",
//   },
//   {
//     email: "pankajsoni93444@gmail.com",
//     amount: 100,
//     currency: "eur",
//     status: "paid",
//     transactionId: "in_1QrwyRSGoMPFaHdYbmkGGTJd",
//     invoice:
//       "https://invoice.stripe.com/i/acct_1PAXkMSGoMPFaHdY/test_YWNjdF8xUEFYa01TR29NUEZhSGRZLF9SbFR3YWFLbTVyWkJjSnZtZ0pQWW1DV2Zuc3AxVllzLDEzMDMwNjU0Ng0200zhLrkkSu?s=ap",
//     createdAt: "13/02/2025",
//   },
// ];

const AdminTransaction = () => {
    const [transaction,setTransaction]=useState([]);


    const getTransactionData=async(req,res)=>{
        try{
            const response=await HttpClient.get('/stripe/subscription-transaction');
            if(response.status===200){
                setTransaction(response?.data?.data)
            }


        }catch(err){
            return res.status(404).send({
                success:false,
                message:err.message             
            })
        }
    }

    useEffect(()=>{
        getTransactionData()

    },[])

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Transaction History</h2>
      <div className="table-responsive">
        <table className="table table-striped table-bordered fw-bold">
          <thead className="table-dark">
            <tr>
              <th>Email</th>
              <th>Amount</th>
              <th>Currency</th>
              <th>Status</th>
              <th>Invoice ID</th>
              <th>Invoice</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {transaction?.map((transaction, index) => (
              <tr key={index}>
                <td>{transaction?.email}</td>
                <td>{transaction?.amount}</td>
                <td>{transaction?.currency.toUpperCase()}</td>
                <td>
                  <span className={`status-badge ${transaction.status}`}>{
                    transaction?.status
                  }</span>
                </td>
                <td>{transaction?.transactionId}</td>
                <td>
                  <a
                    href={transaction.invoice}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    View Invoice
                  </a>
                </td>
                <td>{transaction?.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTransaction;
