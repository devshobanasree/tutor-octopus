"use client";
import React, { useEffect, useState } from "react";
import styles from "./OnlineResourcesTable.css";
import { message, Switch, Table } from "antd";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// import moment from "moment";

function OnlineResourcesTable(props) {
  const { page, pageSize, setPage, setPageSize, total } = props;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const data = useSelector((state) => state?.support?.tickets);
  const data = useSelector((state) => state?.onlineMaterial?.materialData);

  const handleRoute = (id) => {
    console.log(id, "hanid");
    navigate(`/OnlineResourcesDetails/${id?.key}`);
  };

  const handlePageChange = (page, pageSize) => {
    setPage(page);
    setPageSize(pageSize);
  };

  const columns = [
    {
      title: "Batch",
      dataIndex: "batch",
      key: "batch",
    },
    {
      title: "No. of Students",
      dataIndex: "studentFreq",
      key: "studentFreq",
    },

    {
      title: "Action",
      key: "action",
      render: (key) => (
        <a
          key={key}
          className={`${styles.tdIcons}`}
          onClick={() => handleRoute(key)}
        >
          View More
        </a>
      ),
    },
  ];

  const datas = data?.map((v, i) => {
    return {
      key: v?._id,
      batch: v?.batch,
      studentFreq:v?.studentFreq
      // titles: v?.title,
      // website: v?.site_info?.website_name,
      //   created: timeFormat(v?.createdAt),
      // status: v?.status_details?.param_description,
    };
  });

  return (
    <>
      {datas.length > 0 ? (
        <Table
          className={`${styles.tablepagination} w-100`}
          columns={columns}
          dataSource={datas}
          pagination={false}
          // pagination={{ showSizeChanger: true, pageSize: pageSize ?? 10 , total : total, onChange : handlePageChange , current: page ?? 1 }}
          size="small"
          // scroll={{ x: 100 }}
        />
      ) : (
        <>
          <div className="d-flex flex-column align-items-center justify-content-center text-center fw-light text-1" style={{minHeight:'40vh'}}>
            <img src="./img/email.png" alt="" height={45} width={45} />
            <div>No Data</div>
          </div>
        </>
      )}
    </>
  );
}

export default OnlineResourcesTable;
