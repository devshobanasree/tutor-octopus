const { default: mongoose } = require("mongoose");
const { emailNotification } = require("../helpers/email");
const sendWhatsAppNotification = require("../helpers/whatsapp");
const { Calender } = require("../Models/Calender");
const { Educator_info } = require("../Models/Educator_info");
const { Student } = require("../Models/Student");
const sendInAppNotification = require("../helpers/appnotification");
const NotificationService = require("../helpers/pushnotification");

const verifyTime = (
  newHour,
  newMinute,
  newEndHour,
  newEndMinute,
  allClasses,
  duration
) => {
  console.log("inside time");

  if (newHour > newEndHour) {
    console.log("rafas");
    return "invalid Slot";
  }

  if (Number(duration) >= 180)
    return "invalid Duration! classes cannot be held for more than 3 hours";

  // const allClasses = await Calender.find({ managedBy: managedBy, date: date });
  let error = "";
  if (allClasses) {
    const result = allClasses.forEach((cls) => {
      console.log(cls);
      let [startHour, startMinute] = cls.startTime.split(":").map(Number);
      let [endHour, endMinute] = cls.endTime.split(":").map(Number);
      if (
        (newHour >= startHour && newHour <= endHour) ||
        (newHour == startHour && newMinute == startMinute) ||
        (endHour == newEndHour && endMinute == newEndMinute)
      ) {
        error = "Slot is already Booked !";
      } else if (newHour < startHour && newEndHour > startHour)
        error = "Slot is already Booked !";
      else if (newHour == newEndHour && newMinute - newEndMinute < 30) {
        error = "Class less than 30 mins can't exist";
      } else if (newHour < startHour) {
        startMinute = startMinute + (startHour - newHour) * 60;
        // console.log(startMinute)

        // console.log(startMinute," - ",newMinute ,startMinute - newMinute)
        if (startMinute - newMinute <= 30) {
          error =
            "Slot is already Booked for you! A class is already existimg in less than 30 mins";
        }
      } else if (newHour == startHour && newMinute > startMinute) {
        error = "Slot is already Booked for you!";
      } else if (newEndHour > newHour) {
        newEndMinute = (newEndHour - newHour) * 60 + newEndMinute;
        console.log(newEndMinute, " ", newMinute, "hello");
        if (newEndMinute - newMinute < 30) {
          error = "class cannot be less than 30 mins";
        }
      }
    });
    console.log("res", error);
    return error;
  }
};

exports.add = async (req, res) => {
  try {
    const fcmToken='cDxEk9vxUNkHpdAW5Aw8Ju:APA91bH68Kkymal5te1rJ2QHRYV0fHpE7dMzNtLJzeSk74MLXhQvnIHBYnd9gOF0UZBGqnTWyYjES4RySuFV65cIe8aD13H425OanMSZ9Zm9PswQOonWHhQ'
    const {
      batch,
      description,
      date,
      startTime,
      endTime,
      duration,
      managedBy,
      subject,
      lesson,
      access
    } = req.body;
    const data = {
      batch,
      description,
      date,
      startTime,
      endTime,
      duration,
      managedBy:req.user.instituteId?req.user.instituteId:req.user.userId,
      subject,
      lesson,
      access: [req.user.instituteId ? req.user.instituteId : null, req.user.userId, access?access:null],
      status:"upcoming"

    };

    const allClasses = await Calender.find({
      managedBy: managedBy,
      date: date,
    });

    const [newHour, newMinute] = startTime.split(":").map(Number);
    const [newEndHour, newEndMinute] = endTime.split(":").map(Number);

    const error = verifyTime(
      newHour,
      newMinute,
      newEndHour,
      newEndMinute,
      allClasses,
      duration
    );

    if (error) {
      console.log("error", error);
      throw new Error(error);
    }


    let event = new Calender(data);
    const students=await Student.find({managedBy:data?.managedBy,batch:data?.batch});
    const emails = students.map(student => student.email);
   const fcmTokens = students.map(student => student.fcmToken);
    console.log(emails,".........117");
    const mobileNumber = students.map(student => student.mobileNumber);
    const emailContent = `
    <h2>Welcome to Tutor Octupus</h2>
    <p>Hey, You have upcoming class at ${data?.startTime}</p>
    
`;
    event = await event.save();
    await emailNotification(emails,"Upcoming Class Tutor Octupus",emailContent);
   //await sendWhatsAppNotification(mobileNumber,`you have upcoming class at ${event?.date}`)
   await sendInAppNotification(emails,"Upcoming Class Tutor Octupus",`You have upcoming class at ${data?.startTime}`,"Student");
   await NotificationService.sendNotification(fcmTokens,"Upcoming Class Tutor Octupus",`You have upcoming class at ${data?.startTime}`)
    

    //send mail to all students who are in same batch



    return res.status(200).send({
      success: true,
      message: "Added event",
      data:event
    });
  } catch (err) {
    return res.send({
      success: false,
      message: err.message,
    });
  }
};

const studentData = async (year, month, date, batch, id) => {
  // let event={}
  if (date) {
    const event = await Calender.find({
      managedBy: id,
      batch: batch,
      date: date,
    });
    return event;
  } else if (month && year) {
    const filterData = [];
    const events = await Calender.find({ managedBy: id, batch: batch });
    events.forEach((event) => {
      const [date, eventMonth, eventYear] = event.date.split("/").map(Number);
      if (eventMonth == month && year == eventYear) {
        filterData.push(event);
      }
    });
    return filterData;
  } else if (year) {
    const events = await Calender.find({ managedBy: id, batch: batch });
    events.forEach((event) => {
      const [date, eventMonth, eventYear] = event.date.split("/").map(Number);
      if (year == eventYear) {
        filterData.push(event);
      }
    });
    return filterData;
  }
};

exports.read = async (req, res) => {
  try {
    const { year, month, date, batch} = req.query;
    const id=req.user.instituteId?req.user.instituteId:req.user.userId;

    //checking for students
    if (batch) {
      const event = await studentData(year, month, date, batch, id);
      console.log(event);
      if (event || event.length > 0) {
        return res.status(200).send({
          success: true,
          data: event,
        });
      } else {
        return res
          .status(404)
          .send({ message: "There is no event in your calender" });
      }
    }

    //checking for tutors
    const events = await Calender.find({ managedBy: id });
    console.log(events.length);

    if (!events) {
      return res
        .status(404)
        .send({ message: "There is no event in your calender" });
    }

    const filterData = [];
    if (date) {
      //for a particular date
      const data = await Calender.find({ managedBy: id, date: date });
      return res.status().send({
        success: true,
        data: data,
      });
    } else if (month) {
      //for a particular month

      events.forEach((event) => {
        //extracting the date, month and year into seprate data variables
        const [date, eventMonth, eventYear] = event.date.split("/").map(Number);

        if (eventMonth == month && year == eventYear) {
          filterData.push(event);
        }
      });
      if (!filterData.length > 0) {
        return res.status(404).send({
          message: "There is no event for the month in your calender",
        });
      } else {
        return res.status(200).send({
          success: true,
          data: filterData,
        });
      }
    }
    return res.status(200).send({
      success: true,
      data: events,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.readById = async (req, res) => {
  try {
    const _id=req.query
    const {role } = req.query;
    let events=[];
    if (role === "student") {
      const student = await Student.findById(_id);
      if (!student) {
        return res.status(404).send({
          message: "There is no student",
        });
      }
      const { managedBy, batch } = student;
      events = await Calender.find({ batch: student.batch,managedBy:managedBy });
    }

    else if(role==="teacher"){
     // const objectId = new mongoose.Types.ObjectId(_id);

       events=await Calender.find({access:_id}).sort(
        {"startTime":1}
       );
    }
   
  //  console.log(events,"....................events")

    if (events.length === 0 || !events) {
      return res.send({
        success: false,
        message: "There are no events to show",
      });
    }
     
    return res.send({
      success: true,
      data: events,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.readOne = async (req, res) => {
  try {
    const { _id } = req.params;
    console.log("272..........",_id,"...........",req.params)
    const eventData = await Calender.findOne({_id: _id });
    if (!eventData) {
      return res
        .status(404)
        .send({ message: "There is no event in your calender" });
    }
    return res.status(200).send({
      success: true,
      data: eventData,
    });
  } catch (error) {
    console.error("Error During Fetch One Event:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.update = async (req, res) => {
  try {
    const {
      batch,
      description,
      date,
      startTime,
      endTime,
      duration,
      managedBy,
      subject,
      lesson,
    } = req.body;
    const { _id } = req.params;
    const data = await Calender.find({ _id });

    if (
      startTime != data.startTime ||
      endTime != data.endTime ||
      duration != data.duration
    ) {
      const allClasses = await Calender.find({
        managedBy: req.user.instituteId?req.user.instituteId:req.user.userId,
        date: date,
        _id: { $ne: _id },
      });
      const [newHour, newMinute] = startTime.split(":").map(Number);
      const [newEndHour, newEndMinute] = endTime.split(":").map(Number);

      const error = verifyTime(
        newHour,
        newMinute,
        newEndHour,
        newEndMinute,
        allClasses,
        duration
      );

      if (error) {
        console.log("error", error);
        throw new Error(error);
      }
    }

    const cls = await Calender.findOneAndUpdate(
      { _id },
      {
        batch,
        description,
        date,
        startTime,
        endTime,
        duration,
        managedBy:req.user.instituteId?req.user.instituteId:req.user.userId,
        subject,
        lesson,
      },
      { new: true }
    );

    return res.status(200).send({
      success: true,
      data: cls,
      message: "Updated successfully",
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateById = async (req, res) => {
  try {
    const {_id,status} = req.body;
    //console.log(req.query);
    if (!_id) {
      return res.status(400).send({ message: "ID is required" });
    }

    const updatedEvent = await Calender.findByIdAndUpdate(
      _id,
      { $set: { status: status } },
      { new: true, useFindAndModify: false }
    );
    const students=await Student.find({managedBy:updatedEvent?.managedBy,batch:updatedEvent?.batch});
    if(!students.length){
      return res.status(204).send({
        message:'there are no students in this batch'
      })
    }

    if (!updatedEvent) {
      return res.status(404).send({ message: "Event not found" });
    }

    // const io = req.app.get('io'); // Get the Socket.IO instance
    // io.emit('eventUpdated', updatedEvent); // Broadcast updated event to all clients
    //console.log("Event emitted:", updatedEvent);
    const emails = students.map(student => student.email);
    const fcmTokens = students.map(student => student.fcmToken);
    const number = students.map(student => student.mobileNumber);
    const statusMessage=status==='start'?`<p>Login from your dashboard and join</p>`:`<p></p>`
    const emailContent = `
    <h2>Welcome to Tutor Octupus</h2>
    <p>Hey, Your class is ${status} </p>   
     <p>${statusMessage}</p>   
`;
    //await emailNotification(emails,"Upcoming Class Tutor Octupus",emailContent);
    //await sendWhatsAppNotification(number,"Upcoming Class Tutor Octupus",emailContent);
    await sendInAppNotification(emails,"Event",`Your class is ${status}.Login and Join the session`,"Student")
    await NotificationService.sendNotification(fcmTokens,`Your class is ${status}`,`${updatedEvent.subject,"            ",updatedEvent.description}`)

    return res.status(200).send({ message: "Updated live status", data: updatedEvent });
  } catch (err) {
    return res.status(404).send({ message: err.message });
  }
};


exports.delete = async (req, res) => {
  try {
    const { _id } = req.params;
    const cls = await Calender.findByIdAndDelete({ _id });

    return res.status(200).send({
      success: true,
      data: cls,
      message: "Deleted successfully",
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
