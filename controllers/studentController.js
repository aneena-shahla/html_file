const Student = require("../models/Student");

exports.createStudent = async (req, res) => {

  try {

    const {
      name,
      rollNumber,
      classId,
      divisionId
    } = req.body;

    const student = new Student({

      name,
      rollNumber,
      classId,
      divisionId,

      photo: req.file
        ? req.file.filename
        : "",

      createdBy: req.user.id

    });

    await student.save();

    res.status(201).json({
      message: "Student added successfully",
      student
    });

  } catch (error) {

    res.status(500).json(error);

  }

};


exports.getStudents = async (req, res) => {

  try {

    const students = await Student.find()
    .populate("classId")
    .populate("divisionId")
    .populate("createdBy", "name");

    res.json(students);

  } catch (error) {

    res.status(500).json(error);

  }

};