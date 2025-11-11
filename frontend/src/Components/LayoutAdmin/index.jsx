import { constants } from "../../utils";
import '../../Components/LayoutTutor/LayoutTutor.css'
import MobilemenuNavbar from "../Navbars/mobilenavbar";
import Sidenavbar from "../Navbars/sidenavbar";
import TopBar from "../Navbars/topbar";
import { ADMIN_MAIN_OPTIONS } from "../../utils/routesType";


export default function LayoutAdmin({ children }) {
  return (
    <div>
      <div class="container-fluid">
        <MobilemenuNavbar
         type="admin"
        sideBarOptions={ADMIN_MAIN_OPTIONS}
        />
        <div class="row">
          <nav class="col-md-3 sidenavWidth d-none mdblo bg-light sidebar vh-100 sideNav px-0">
            <Sidenavbar
               type="admin"
              sideBarOptions={ADMIN_MAIN_OPTIONS}
            />
          </nav>
          {/* <TopBar type="admin" sideBarOptions={ADMIN_MAIN_OPTIONS} /> */}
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
