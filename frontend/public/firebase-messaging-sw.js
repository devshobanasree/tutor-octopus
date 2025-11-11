importScripts("https://www.gstatic.com/firebasejs/11.3.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.3.1/firebase-messaging-compat.js");

 const firebaseConfig = {
    apiKey: "AIzaSyC_jr2zhysw78x4hGDzwONsxmxQoPSwhco",
    authDomain: "tutor-octupus.firebaseapp.com",
    projectId: "tutor-octupus",
    storageBucket: "tutor-octupus.firebasestorage.app",
    messagingSenderId: "1044417304360",
    appId: "1:1044417304360:web:8747a52d1d834d5f2ca21d",
    measurementId: "G-Q3K1V643QL"
  };

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();


self.addEventListener('push', function (event) {
  const payload = event.data.json();
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  event.waitUntil(
    self.registration.showNotification(notificationTitle, notificationOptions)
  );
});

messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
      body: payload.notification.body,
      icon: payload.notification.image,
    };
  
    self.registration.showNotification(notificationTitle, notificationOptions);
  });

// messaging.onBackgroundMessage((payload) => {
//   console.log("Received background message ", payload);
// //   self.registration.showNotification(payload.notification.title, {
// //     body: payload.notification.body,
// //     icon: "/firebase-logo.png",
// //   });
// });
