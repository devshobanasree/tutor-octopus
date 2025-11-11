"use client";
import React, { useEffect, useState } from "react";
import styles from "./OnlineResourcesTable.css";
import { message, Switch, Table } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CiCircleQuestion } from "react-icons/ci";
import {
  MdDownloadForOffline,
  MdOutlineDownloadForOffline,
} from "react-icons/md";
// import moment from "moment";

function OnlineResourcesDetailsTable(props) {
  const { page, pageSize, setPage, setPageSize, total } = props;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const data = useSelector((state) => state?.support?.tickets);
  const data = useSelector((state) => state?.onlineMaterial?.materialData);

  const { id } = useParams();
  console.log(id, "idd");

  let news = data.filter((item) => {
    return item?._id === id;
  });

  console.log(news, "newss");

  console.log(data, "data");

  const handlePageChange = (page, pageSize) => {
    setPage(page);
    setPageSize(pageSize);
  };

  const handleRoute = (url) => {
    window.open(url, "_blank");
  };

  const columns = [
    {
      title: "Posted on",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "File Type",
      dataIndex: "fileType",
      key: "fileType",
    },

    {
      title: "File",
      key: "resourceUrl",
      render: (record) => (
        <a onClick={() => handleRoute(record.resourceUrl)}>
          {/* <a key={key}  
            onClick={() => handleRoute(key)}
            target="_blanks"> */}
          {/* <CiCircleQuestion></CiCircleQuestion> */}
          <MdDownloadForOffline
            style={{ width: "20px", height: "20px", color: "red" }}
          ></MdDownloadForOffline>
        </a>

        // <a
        //   key={key}
        //   //   className={`${styles.tdIcons}`}
        //   onClick={() => handleRoute(key)}
        // >
        //   <CiCircleQuestion></CiCircleQuestion>
        // </a>
      ),
    },
  ];

  const datas = news?.[0]?.resources?.map((v, i) => {
    console.log(v, "kk");
    return {
      key: v?._id,
      date: v?.date,
      fileType: v?.urlType,
      resourceUrl: v?.resourceUrl,
      // titles: v?.title,
      // website: v?.site_info?.website_name,
      //   created: timeFormat(v?.createdAt),
      // status: v?.status_details?.param_description,
    };
  });

  return (
    <>
      <Table
        className={`${styles.tablepagination}`}
        columns={columns}
        dataSource={datas}
        pagination={false}
        // pagination={{ showSizeChanger: true, pageSize: pageSize ?? 10 , total : total, onChange : handlePageChange , current: page ?? 1 }}
        size="small"
        // scroll={{ x: 100 }}
      />
    </>
  );
}

export default OnlineResourcesDetailsTable;
