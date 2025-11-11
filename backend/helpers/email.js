// emailService.js

const nodemailer = require("nodemailer");

/**
 * Sends an email using Nodemailer.
 * @param {string} email - Recipient email address.
 * @param {string} subject - Subject of the email.
 * @param {string} htmlContent - HTML content of the email.
 */
const emailVerification = async (email, subject, htmlContent,id) => {
    try {
       //console.log("13")
       const transporter = nodemailer.createTransport(
        {
          host: 'mail.privateemail.com',
          // host: 'smtp.ethereal.email',
          port: 587,
          secure: false, // true for port 465, false for other ports
          auth: {
            user: 'contactus@tutoroctopus.com',
            pass: '@Aadhisha143', // email password
          },
        },
        {
          tls: {
            rejectUnauthorized: false,
            timeout: 1500,
            // secureOptions: number | undefined;
            // secureProtocol: string | undefined;
          },
        }
      );
        const mailOptions = {
            from:'contactus@tutoroctopus.com',
            to: email,
            subject,
            html: htmlContent,
        };



    //     const transporter = nodemailer.createTransport({
    //         service: "Gmail",  // Use your email service provider
    //         auth: {
    //             user: 'pankajsoni93444@gmail.com', // Your Gmail account
    //             pass: 'crqd ypbg ybyw vzfs' // Your Gmail password
    //         },
    //     });
    //    // console.log("20")
    //     const mailOptions = {
    //         from: process.env.EMAIL_USER,
    //         to:email,
    //         subject:subject,
    //         html: htmlContent,
    //         dsn: {
    //             id: id,
    //             return: 'full',  // Can be 'headers' or 'full' for detailed delivery info
    //             notify: ['failure', 'delay'], // Notifications on failure or delay
    //             recipient: email,
    //         },
    //     };
        //console.log("27")
        const response = await transporter.sendMail(mailOptions);

        if (!response.accepted.length) {
            throw new Error(`Email not accepted for delivery: ${response.response}`);
        }

        //console.log('Email sent successfully:', response);

        //console.log("Email sent successfully!");
    } catch (error) {
        console.error("Error sending email:", error,"........................................................................");
        throw new Error("Email sending failed");
    }
};



const emailNotification = async (email, subject, htmlContent) => {
    try {
        
        console.log(email,subject,htmlContent,"email,subject,htmlContent,.......")
    //     const transporter = nodemailer.createTransport({
    //         service: "Gmail",  // Use your email service provider
    //         auth: {
    //             user: 'pankajsoni93444@gmail.com', // Your Gmail account
    //             pass: 'crqd ypbg ybyw vzfs' // Your Gmail password
    //         },
    //     });
    //    // console.log("20")
    //     const mailOptions = {
    //         from: process.env.EMAIL_USER,
    //         to:email[0],
    //         bcc: email,
    //         subject,
    //         html: htmlContent,
    //     };
       // console.log("27")


       const transporter = nodemailer.createTransport(
        {
          host: 'mail.privateemail.com',
          // host: 'smtp.ethereal.email',
          port: 587,
          secure: false, // true for port 465, false for other ports
          auth: {
            user: 'contactus@tutoroctopus.com',
            pass: '@Aadhisha143', // email password
          },
        },
        {
          tls: {
            rejectUnauthorized: false,
            timeout: 1500,
            // secureOptions: number | undefined;
            // secureProtocol: string | undefined;
          },
        }
      );
        const mailOptions = {
            from:'contactus@tutoroctopus.com',
            to: email,
            subject,
            html: htmlContent,
        };

        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully............131!");
    } catch (error) {
        console.error("Error sending email:", error,"........................................................................");
        throw new Error("Email sending failed");
    }
};

module.exports =  {emailVerification,emailNotification};
