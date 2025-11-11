import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import {
  Button,
  Card,
  Container,
  Dropdown,
  Navbar,
  Tab,
  Tabs,
} from "react-bootstrap";
import "./OnlineResources.css";
import { useEffect, useState } from "react";

import { Typography } from "antd";
import { userId, validMIMETypes } from "../../utils/constants.utils";
import { useDispatch, useSelector } from "react-redux";
import OnlineResourcesDetailsTable from "../../Components/Tables/OnlineResourcesTable/OnlineResourcesDetailsTable";
const { Text } = Typography;

const OnlineResourcesDetail = ({ userData }) => {
  const [fileList, setFileList] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState();
  const [batch, setBatch] = useState();

  const location = useLocation();
  console.log(location.pathname, "locc");

  useEffect(() => {
    const newset = Array.from(
      new Set(JSON.parse(sessionStorage.getItem("batch")))
    );

    let options = newset.map((item) => ({ label: item, value: item }));
    // console.log(newset, "newset");
    // if (newset.length > 0) {
    setBatch(options);
    // }
  }, []);

  const navigate = useNavigate();
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      alert("YOU ARE NOT LOGGED IN! KINDLY LOGIN! CLICK OK BUTTON 2 TIMES");
      console.log("check");
      navigate("/Login");
      console.log("check");
    }
  }, []);

  const data = useSelector((state) => state?.onlineMaterial?.materialData);

  return (
    <div>
      <div class="container-fluid">
        <div class="row">
          <div class="dashboard-header px-md-4">
            <OnlineResourcesDetailsTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineResourcesDetail;
