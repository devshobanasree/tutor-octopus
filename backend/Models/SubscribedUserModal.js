const mongoose = require('mongoose');

const subscribedUserSchema = new mongoose.Schema({
  userId: {
   // type: mongoose.Schema.Types.ObjectId,
   type:String,
   // ref: 'Educator_info',
    required: true,
    unique: true
  },
  subscriptionId: {
    type: String,
    required: true,
    unique: true
  },
  subscriptionType: {
    type: String,
   // required: true
  },
  subscriptionStatus: {
    type: String,
    enum: ['active', 'canceled', 'trialing', 'incomplete', 'incomplete_expired', 'past_due', 'unpaid'],
    default: 'active'
  },
  subscriptionStartDate: {
    type: Date,
    required: true
  },
  subscriptionEndDate: {
    type: Date,
    required: true
  },
  email:{
    type:String,
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const SubscribedUser = mongoose.model('SubscribedUser', subscribedUserSchema);

module.exports = SubscribedUser;
