import { getMessaging, getToken } from "firebase/messaging";
import { initializeApp } from "firebase/app";
const firebaseConfig = {
    apiKey: "AIzaSyC_jr2zhysw78x4hGDzwONsxmxQoPSwhco",
    authDomain: "tutor-octupus.firebaseapp.com",
    projectId: "tutor-octupus",
    storageBucket: "tutor-octupus.firebasestorage.app",
    messagingSenderId: "1044417304360",
    appId: "1:1044417304360:web:8747a52d1d834d5f2ca21d",
    measurementId: "G-Q3K1V643QL"
  };

const vapidKey='BKSueCwhb-Y9Vs11T33qDModuOwGK40Om2gS_WKwYCHFh2L6Fo3wr0eMKhExW4HaSZw5iHd6fYwxmpu1Qo3-fJ4'

const app = initializeApp(firebaseConfig);
 const messaging = getMessaging(app);

 // Register Service Worker
navigator.serviceWorker
  .register("/firebase-messaging-sw.js")
  .then((registration) => {
    console.log("Service Worker Registered:", registration);
  })
  .catch((error) => {
    console.error("Service Worker Registration Failed:", error);
  });

 export const requestFCMToken=async()=>{

    return Notification.requestPermission().then((permission)=>{
       // console.log(permission,".............20")
        if(permission==='granted'){
            //console.log(getToken(messaging,{vapidKey}),".........23")
            //debugger
            return getToken(messaging,{vapidKey})

        }
        else{
            throw new Error('notification not granted')
        }
    }).catch((err)=>{
        console.log(err,"..............");
    })
 }