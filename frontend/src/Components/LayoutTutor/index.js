import { constants } from "../../utils/index.js";
 
import MobilemenuNavbar from "../../TutorPanel/SideNavbar/MobilemenuNavbar";
import Sidenavbar from "../../TutorPanel/SideNavbar/Sidenavbar";
import TopBar from "../../TutorPanel/SideNavbar/TopBar";
import './LayoutTutor.css'
import { SUBTUTOROPTIONS, TUTOROPTIONS } from "../../utils/constants.utils.js";
import { SUBTUTOR, TUTOR } from "../../utils/routesType.js";

export default function LayoutTutor({ children }) {
  //console.log(sessionStorage.getItem('role'),".........9-role")

  return (
    <div>
      <div class="container-fluid">
        <MobilemenuNavbar 
        role={sessionStorage.getItem('role')}
       // sideBarOptions={sessionStorage.getItem('role')==='PrivateTutor'?TUTOR:SUBTUTOR}
        />
        <div class="row">
          <nav class="col-md-3 sidenavWidth d-none mdblo bg-light sidebar vh-100 sideNav px-0">
            <Sidenavbar
              role={sessionStorage.getItem('role')}
              //sideBarOptions={sessionStorage.getItem('role')==='PrivateTutor'?TUTOR:SUBTUTOR}
            />
          </nav>
          <TopBar />
          <main
            role="main"
            class="col-md-8 col-lg-9 sidebar5 overflow-auto mainDashboard"
            style={{background:"#f5efef", width:"79%"}}
          >
            {/* <div className="fixed-top"> */}
            {/* </div> */}
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
