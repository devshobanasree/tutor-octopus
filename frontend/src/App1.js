import { useEffect, useState } from "react";
import PricingCard from "./Components/PricingCard";
import "./styles/PricingApp.css";
import { toast } from "react-toastify";
import { HttpClient } from "./server/client/http";

function App1() {
  const [selectMonthly, setSelectMonthly] = useState(true);
  const [planData,setPlanData]=useState([]);
  const [checkCall,setcheckCall]=useState(false)

  const getSubscriptionDetails=async ()=>{
    try{
     // debugger
     setcheckCall(true)
      const response=await HttpClient.get('/subConfig/stripe');
      if(response.status===200){
        setPlanData(response?.data?.products);

      }

    }catch(err){
      if(err.status===404){
        toast.error(err.message||"there is some error");
      }
     
    }
  }

  useEffect(() => {
    if (checkCall===false) { // Avoid unnecessary calls
      getSubscriptionDetails();
    }
  }, []);
  

  return (
    <div className="PricingApp">
      <div className="app-container">
        {/* Header */}
        <header>
          <div className="header-row">
            <p>Monthly</p>
            <label className="price-switch">
              <input
                className="price-checkbox"
                onChange={() => {
                  setSelectMonthly((prev) => !prev);
                }}
                type="checkbox"
              />
              <div className="switch-slider"></div>
            </label>
            <p>Annually</p>
          </div>
        </header>
        {/* Cards here */}
        <div className="pricing-cards">
        {
        planData?.map((item)=>(
          <PricingCard
          img="/img/img-4.png"
          price={selectMonthly ?item?.prices[0]?.unit_amount : "499.9"}
          storage={item?.name}
          users="http://localhost:3000/loginhttp://localhost:3000/login"
          sendUp="Upgrade"
          value={item?.name}
          description={item?.description}
          metadata={item?.metadata}
          id={item?.id}
        />

        ))

         

        }
          
        </div>
      </div>
    </div>
  );
}

export default App1;
