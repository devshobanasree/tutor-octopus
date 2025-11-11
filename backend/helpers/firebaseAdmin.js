const admin = require("firebase-admin");
const serviceAccount = require("./firebase_service_account.json"); // Download from Firebase Console

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;
