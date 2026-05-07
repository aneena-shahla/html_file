const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.createTeacher = async (req, res) => {

  try {

    const { name, username, password } = req.body;

    const existingUser = await User.findOne({ username });

    if (existingUser) {

      return res.status(400).json({
        message: "Username already exists"
      });

    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const teacher = new User({
      name,
      username,
      password: hashedPassword,
      role: "TEACHER"
    });

    await teacher.save();

    res.status(201).json({
      message: "Teacher created successfully",
      teacher
    });

  } catch (error) {

    res.status(500).json(error);

  }

};