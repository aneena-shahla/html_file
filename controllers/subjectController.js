const Subject = require("../models/Subject");

exports.createSubject = async (req, res) => {

  try {

    const { subjectName } = req.body;

    const existingSubject = await Subject.findOne({
      subjectName
    });

    if (existingSubject) {

      return res.status(400).json({
        message: "Subject already exists"
      });

    }

    const subject = new Subject({
      subjectName
    });

    await subject.save();

    res.status(201).json({
      message: "Subject created successfully",
      subject
    });

  } catch (error) {

    res.status(500).json(error);

  }

};


exports.getSubjects = async (req, res) => {

  try {

    const subjects = await Subject.find();

    res.json(subjects);

  } catch (error) {

    res.status(500).json(error);

  }

};