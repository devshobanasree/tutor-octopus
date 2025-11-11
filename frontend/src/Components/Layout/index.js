import { constants } from "../../utils/index.js";
import StudentSideNavBar from "../../TutorPanel/SideNavbar/StudentSideBar";
import TopBarStu from "../../StudentPanel/SideNavbarStudent/TopBarStu";
import MobilemenuNavbarStu from "../../StudentPanel/SideNavbarStudent/MobilemenuNavbarStu";
import './LayoutStudent.css'

export default function Layout({ children }) {
  return (
    <div>
      <div class="container-fluid">
        <MobilemenuNavbarStu 
        sideBarOptions={constants.STUDENTSIDEBAROPTIONS}
        />
        <div class="row">
          <nav class="col-md-3 d-none d-md-block bg-light sidebar vh-100 sidenav px-0">
            <StudentSideNavBar
              sideBarOptions={constants.STUDENTSIDEBAROPTIONS}
            />
          </nav>
          <TopBarStu />
          <main
            role="main"
            class="col-md-8 col-lg-9 sidebar5 overflow-auto mainDashboard"
            style={{background:"#f5efef", width:"79%"}}
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
