const Notifications = require("../Models/NotificationModel"); // Adjust the path as needed

const sendInAppNotification = async (emails, title, description, role) => {
  try {
    // Prepare an array of notification objects
    const notifications = emails.map((email) => ({
      email,
      title,
      description,
      role,
    }));

    // Insert multiple documents into the Notifications collection
    const result = await Notifications.insertMany(notifications);
    console.log("Notifications sent successfully:", result);
  } catch (error) {
    console.error("Error sending notifications:", error);
  }
};

module.exports = sendInAppNotification;
