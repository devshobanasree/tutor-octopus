import React, { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Card, Badge, Tabs, Tab, Button, Form } from 'react-bootstrap';
import MobilemenuNavbar from '../SideNavbar/MobilemenuNavbar';
import Sidenavbar from '../SideNavbar/Sidenavbar';
import TopBar from '../SideNavbar/TopBar';
import './ExpenseMain.css'
import { setActiveQuiz } from '../../redux/quizslice';
import ExpenseHome from './ExpenseHome';
import RevenueCard from './RevenueCard';
import ExpenseCalendar from './ExpenseCalendar';
import CommonAllTable from '../../Components/Common/commonAllTable';
import BatchList from '../../BackendComp/BatchList';
import { setTransaction } from '../../redux/transactionslice';
import { useDispatch, useSelector } from 'react-redux';
import { ReadTrasaction } from '../../apicalls/Transaction';
import Settings from './Settings';

const ExpenseMain = (userData) => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("home");
  const [Transactions, setTransactions] = useState({ total: {}, data: [] });
  
  
  const fetchData = useCallback(async () => {
     const transactions = await ReadTrasaction({
      teacherId: sessionStorage.getItem("userId")
    });
    console.log(transactions.total)
    setTransactions(transactions);
    dispatch(setTransaction(transactions.data));
  }, [dispatch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);


  const data = useSelector((state) => {
    return state.transaction.data;
  });

  const [total, setTotal] = useState({});

  return (
    <div>
      {/* <MobilemenuNavbar userData={userData} /> */}
      <div className="container-fluid">
        <div className="row">
          {/* <nav className="col-md-3 d-none d-md-block bg-light sidebar">
            <Sidenavbar />
          </nav> */}
          {/* <main role="main" className="col-md-8 col-lg-9 sidebar5">
            <TopBar userData={userData} /> */}
            <div className="dashboard-header px-md-4">
              <Tabs
                id=""
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
              >
                
                <Tab eventKey="home" title="Home" className=''
                style={{backgroundColor:'#F5EFEF'}}
                >
                   
                  <span className='ms-4 mt-2 bg-danger-subtle fw-bold'
                   style={{ display: 'inline-block', width: '60px', height: '30px', marginRight: '10px' }}>
                    expense
                   </span>
                  <span className='ms-4 mt-2 bg-success-subtle fw-bold' 
                  style={{ display: 'inline-block', width: '60px', height: '30px', marginRight: '10px' }}>
                    income
                  </span>
                    <Card className="addnewcard bg-primary-subtle">
                      <RevenueCard data={Transactions?.total} />
                      <ExpenseHome  data={data}/>
                    </Card>
                   
                </Tab>
                {/* <Tab eventKey="calender" title="Calender">
                  <div>
                    <Card className="addnewcard">
                      <RevenueCard data={Transactions.total} />
                      <ExpenseCalendar />
                    </Card>
                  </div>
                </Tab> */}
                {/* <Tab eventKey="chart" title="Chart">
                  <div>
                    <Card className="addnewcard">
                      <RevenueCard data={Transactions.total} />
                    </Card>
                  </div>
                </Tab> */}
                <Tab eventKey="transaction" title="Fees-Record">
                  <div>
                    <Card className="addnewcard">
                      <Form.Group className="ms-4 mt-2" controlId="formBasicEmail">
                        <Form.Select
                          aria-label="Default select example"
                          style={{ borderRadius: "30px" ,width:"200px"}}
                          name="batch"
                        >
                          <option value="">Select from Batch</option>
                          <BatchList />
                        </Form.Select>
                      </Form.Group>
                      <CommonAllTable head={['Name', 'Email', 'Status']} data={[{ Name: "Pankaj", Email: "123", Status: "Paid" }]} />
                    </Card>
                  </div>
                </Tab>
                <Tab eventKey="settings" title="Settings">
                  <div>
                    <Card className="addnewcard">
                      <RevenueCard data={Transactions.total} />
                      {/* <ExpenseCalendar /> */}
                      <Settings/>
                    </Card>
                  </div>
                </Tab>
              </Tabs>
            </div>
          {/* </main> */}
        </div>
      </div>
    </div>
  );
};

export default ExpenseMain;
