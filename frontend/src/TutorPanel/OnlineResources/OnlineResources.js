import { Link, useLocation, useNavigate } from "react-router-dom";

import { CiShare2 } from "react-icons/ci";
import { IoIosNotificationsOutline, IoMdArrowDropdown } from "react-icons/io";
import { Card, Container, Dropdown, Navbar, Tab, Tabs } from "react-bootstrap";
import "./OnlineResources.css";
import MobilemenuNavbar from "../SideNavbar/MobilemenuNavbar";
import Sidenavbar from "../SideNavbar/Sidenavbar";
import TopBar from "../SideNavbar/TopBar";
import { useEffect, useState } from "react";
import CommonTable from "../../Components/Common/commonTable";
import Lazyloading from "../../BackendComp/Lazy";
import CloudinaryUploadWidget from "../../Components/UploadImage";
import BatchList from "../../BackendComp/BatchList";
import { toast } from "react-toastify";

import {
  Button,
  Image,
  Select,
  Space,
  Upload,
  message,
  UploadFile,
  ConfigProvider,
  Typography,
  Form,
  Modal,
} from "antd";
import uploadIcon from "../../images/upload.png";
import { userId, validMIMETypes } from "../../utils/constants.utils";
import { ADD_MATERIAL_UPLOAD_URL } from "../../api/axios";
import { useDispatch, useSelector } from "react-redux";
// import { addMaterial } from "../../apicalls/OnlineMaterial";
import OnlineResourcesTable from "../../Components/Tables/OnlineResourcesTable/OnlineResourcesTable.js";
import {
  addMaterial,
  getMaterialTableData,
} from "../../redux/onlineMaterialSlice";
import AddMaterialModal from "../../Components/Modals/AddMaterialModal.js";
// import { toast } from "react-toastify";
const { Text } = Typography;

const OnlineResources = ({ userData }) => {
  const [fileList, setFileList] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState();
  const [batch, setBatch] = useState([]);

  const [activeTab, setActiveTab] = useState("home");
  const [zonePageSize, setZonePageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    console.log("------------ modal", selectedBatch);
    setIsModalOpen(true);
  };
  const handleOk = () => {
    handleSubmit();
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const dispatch = useDispatch();

  console.log(fileList, "fileList");
  const uploadPhoto = (url, questionIndex) => {
    // formDatanew.questions[questionIndex].question.image = url;
    console.log("url", url);
    setMaterialData({ ...materialData, fileUrl: url });
  };

  const [materialData, setMaterialData] = useState({
    batch: null,
    fileUrl: null,
    userId: sessionStorage.getItem('userId'),
  });

  const onchange = (v) => {
    setMaterialData({ ...materialData, batch: v });
  };

  const handleSubmit = () => {
   // debugger;
    if (!materialData.fileUrl) {
      toast.error("Upload a File or Link");
      return;
    }
    let data = { ...materialData };
    addMaterial(data, (error, response) => {
      if (error) {
        console.error(error);
        return;
      }
      if (response?.success) {
        setMaterialData({
          batch: null,
          fileUrl: null,
          userId: userId,
        });
        setSelectedBatch(null);
        setFileList([]);
      }

      console.log(response, "lll");
    });
  };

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

  console.log(batch, "baa");

  const navigate = useNavigate();
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      alert("YOU ARE NOT LOGGED IN! KINDLY LOGIN! CLICK OK BUTTON 2 TIMES");
      console.log("check");
      navigate("/Login");
      console.log("check");
    }
  }, []);
  console.log(userData);

  // function handleChangeDescription(html) {
  //   setNewPostData({ ...newPostData, text: html });
  // }

  //console.log(selectedBatch, "sele");

  //console.log(materialData, "materialData");

  const getMatData = () => {
    dispatch(getMaterialTableData());
  };
  // useEffect(() => {
  //   getMatData();
  // }, []);

  const location = useLocation();
console.log(location.pathname, "path");


  useEffect(() => {
    if (location.pathname === '/OnlineResources' || location?.pathname==='/OnlineResources_institute' || location?.pathname==='/student/student-resource') {
      getMatData();
    }
  }, [location.pathname]);

  const data = useSelector((state) => state?.onlineMaterial?.materialData);

 // console.log(data, "tableData");

  useEffect(() => {}, []);

  return (
    <div>
      {/* <MobilemenuNavbar userData={userData} /> */}
      <div class="container-fluid">
        <div class="row">
          {/* <nav class="col-md-3  d-none d-md-block bg-light sidebar">
            <Sidenavbar />
          </nav> */}
          {/* <main role="main" class="col-md-9  sidebar5  mainDiv">
            <TopBar userData={userData} /> */}
          <div class="dashboard-header px-md-4">
            {/* <Tabs
              id="controlled-tab-example"
              activeKey={activeTab}
              onSelect={(e) => {
                setActiveTab(e);
              }}
            > */}
               
              {/* <Tab eventKey="batch" title="View Material"> */}
                <div className=" mt-4">
                  <Card className="onlineResCard">
                    <div className="w-100 d-flex align-items-center justify-content-end mb-2">
                      <Button
                        className="rounded-sm py-2 px-4 d-flex align-items-center"
                        type="primary"
                        onClick={showModal}
                        style={{
                          height:'40px'
                        }}
                      >
                        + Add Material
                      </Button>
                    </div>

                    {/* <Button type="primary" onClick={showModal}>
                      Open Modal
                    </Button> */}
                    {/* <Form
                  name="validate_other"
                  // {...formItemLayout}
                  // onSubmit={handleSubmit}
                  onFinish={handleSubmit}
                  initialValues={{
                    "input-number": 3,
                    "checkbox-group": ["A", "B"],
                    rate: 3.5,
                    "color-picker": null,
                  }}
                  style={
                    {
                      // maxWidth: 600,
                    }
                  }
                >
                    <Modal
                      title=""
                      open={isModalOpen}
                      // onOk={handleOk}
                      onCancel={handleCancel}
                      width={1000}
                      footer={
                        <>
                        <Button onClick={handleCancel} primary className="me-2 cancelBtn" style={{}}>
                          Cancel
                        </Button>
                        <Button type="primary" onClick={handleOk} htmlType="submit">
                        Add
                      </Button>
                        </>
                      }
                    >
                      
                  <div className="row mt-3">
                    <div className="col-md-6">
                      <label className="">
                        Batch
                        <span> *</span>
                      </label>
                      <Form.Item
                        rules={[
                          {
                            required: true,
                            message: "Enter Batch!",
                          },
                        ]}
                        label=""
                        name="Select Website"
                        style={{ marginBottom: "0" }}
                      >
                        <Select
                          // defaultValue="lucy"
                          placeholder={"Select Batch"}
                          style={{ width: "100%", height: "38px" }}
                          onChange={onchange}
                          value={selectedBatch}
                          options={batch}
                          className={`me-1 `}
                          // showSearch
                          // filterOption={(input, option) =>
                          //   option.label
                          //     .toLowerCase()
                          //     .indexOf(input.toLowerCase()) >= 0
                          // }
                        />
                      </Form.Item>
                    </div>
                    <div className="col-md-6">
                      <label className=""></label>
                      <CloudinaryUploadWidget
                        onlineRes
                        setImage={(url, questionIndex) =>
                          uploadPhoto(url, questionIndex)
                        }
                      />
                    </div>
 
                  </div>
                </Form>
              </Tab>
              <Tab eventKey="batch" title="View Material">
                <div className=" mt-4">
                  <Card className="addnewcard">
                    <Card.Body>
                      <OnlineResourcesTable
                        // page={zonePage}
                        // pageSize={zonePageSize}
                        // setPageSize={setZonePageSize}
                        // setPage={setZonePage}
                         //total={26}
                    </Modal>
                </Form> */}
                    {isModalOpen && (
                      <AddMaterialModal
                        show={isModalOpen}
                        handleClose={handleCancel}
                      />
                    )}

                    <OnlineResourcesTable
                    // page={zonePage}
                    // pageSize={zonePageSize}
                    // setPageSize={setZonePageSize}
                    // setPage={setZonePage}
                    // total={26}
                    />
                  </Card>
                </div>
              {/* </Tab> */}
            {/* </Tabs> */}
          </div>
          {/* </main> */}
        </div>
      </div>
    </div>
  );
};

export default OnlineResources;