const twilio = require('twilio');

//client config
 const accountSid = 'AC6e1bb9e301b4d68550778d5c71e44009';
 const authToken = '6f377ab2cf47183dcd9a35ea3d8edf7e';

//my config
//const accountSid = 'ACb1078138daa65d4c9e9d9d419a462b35';
//const authToken = '11e18c9b77e043ba04428691b63cce64';
const client = twilio(accountSid, authToken);

const sendWhatsAppNotification = async (recipients, message) => {
  try {
    console.log(recipients,"............",message,".......14")
    const promises = recipients.map((recipient) =>
      client.messages.create({
        from: '+16203613720', // Twilio Sandbox number
        to: `9957711685`,
        body: message,
      })
    );

    const results = await Promise.all(promises);
    console.log('Messages sent successfully:', results);
  } catch (error) {
    console.error('Error sending messages:', error);
  }
};

module.exports = sendWhatsAppNotification;
