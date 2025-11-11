const asyncHandler = require('express-async-handler'); // For handling async errors
const quizSchema = require('../Models/Quiz');
const subscriptionSchema = require('../Models/SubscriptionModal');
const studentSchema = require('../Models/Student');
const documentSchema = require('../Models/OnlineResource');
const calendarSchema = require('../Models/Calender');
const { Assignment } = require('../Models/AssignmentModel');

const featureConfig = {
    quiz: { model: quizSchema.Quiz, key: 'quizzes', userField: 'userId' },
    student: { model: studentSchema.Student, key: 'students', userField: 'managedBy' },
    documents: { model: documentSchema.OnlineResource, key: 'documents', userField: 'managedBy' },
    calendar: { model: calendarSchema.Calender, key: 'events', userField: 'managedBy' },
    assignment: { model: Assignment, key: 'assignment', userField: 'managedBy' },
};

const sendUpgradeResponse = (res, feature) => {
    return res.status(202).send({
        success: false,
        message: `Upgrade required to access more ${feature}s.`,
    });
};

const checkSubscription = (feature) => {
    return asyncHandler(async (req, res, next) => {
        const { userId, subscriptionType } = req.user;
        console.log(userId,".............25",subscriptionType)

        // Check if the feature exists in the configuration
        const featureDetails = featureConfig[feature];
        if (!featureDetails) {
            return res.status(400).send({
                success: false,
                message: 'Invalid feature.',
            });
        }

        // Fetch the user's subscription
        const subscription = await subscriptionSchema.findOne({ type: subscriptionType });
        if (!subscription) {
            return res.status(203).send({
                success: false,
                message: 'Subscription not found.',
            });
        }

        const { model, key, userField } = featureDetails;

        // Count the user's usage of the feature
      //  console.log(id,"........id-47")
        const count = await model.countDocuments({ [userField]: userId });
        console.log(count,"..................",subscription[key],"......48")
        if (count >= subscription[key]) {
            return sendUpgradeResponse(res, feature);
        }

        // Allow the request to proceed
        next();
    });
};

module.exports = checkSubscription;
