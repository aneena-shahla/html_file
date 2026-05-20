const Student = require("../models/Student");

exports.createStudent = async (req, res) => {

  try {

    console.log(req.body);

    const student = new Student({
      name: req.body.name,
      rollNumber: req.body.rollNumber
    });

    await student.save();

    res.status(201).json(student);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};

exports.getStudents = async (req, res) => {

  try {

    const students = await Student.find();

    res.json(students);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};