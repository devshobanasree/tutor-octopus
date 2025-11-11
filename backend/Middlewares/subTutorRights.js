const { Educator_info } = require("../Models/Educator_info");

// Higher-order function to pass the moduleName dynamically
const checkTutorAccess = (moduleName) => {
  return async (req, res, next) => {
    try {
      const { userId } = req.user;
      console.log("line-8,subtutorRights")

      if (!userId || !moduleName) {
        return res.status(400).json({ message: "User ID and Module name are required." });
      }

      // Fetch user data from the database
      const user = await Educator_info.findById(userId);

      if (!user) {
        return res.status(404).json({ message: "User not found." });
      }

      const { tutorType, availableModules,instituteId} = user;
      console.log("line-22,subtutorRights.............",tutorType,".......",availableModules);

      // Check tutorType
      if (tutorType === "head") {
        return next(); // Allow access for head tutors
      }

      if (tutorType === "sub") {
        // Check if the specified module is available and its status is true
       // req.user.managedBy=instituteId;
        const module = availableModules.find(
          (mod) => mod.module === moduleName && mod.status === true
        );
       // console.log("line-34,subtutorRights.............",module);

        if (!module) {
          return res.status(403).json({
            message: `Access denied. Please contact your institute head for assistance.`,
            success:false
          });
        }

        return next(); // Allow access if module status is true
      }

      // If tutorType is neither "head" nor "sub", deny access
      return res.status(403).json({ message: "Access denied. Invalid tutor type." });
    } catch (error) {
      console.error("Error in checkTutorAccess middleware:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  };
};

module.exports = checkTutorAccess;

