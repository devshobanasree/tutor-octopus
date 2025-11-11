// import { constants } from "../../utils/index.js";
import MobilemenuNavbar from "../../TutorPanel/SideNavbar/MobilemenuNavbar";
import Sidenavbar from "../../TutorPanel/SideNavbar/Sidenavbar";
import TopBar from "../../TutorPanel/SideNavbar/TopBar";
import "./LayoutInstitute.css";

export default function LayoutInstitute({ children }) {
  return (
    <div>
      <div class="container-fluid">
        <MobilemenuNavbar />
        <div class="row">
          <nav class="col-md-3 sidenavWidth d-none mdblo bg-light sidebar vh-100 sideNav px-0">
            <Sidenavbar  role='institute-head' />
          </nav>
          <TopBar />
          <main
            role="main"
            class="col-md-8 sidebar5 overflow-auto mainDashboard pt-4 mainCont"
            style={{ background: "#f5efef" }}
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
