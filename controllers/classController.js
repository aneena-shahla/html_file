const Class = require("../models/Class");

exports.createClass = async (req, res) => {

  try {

    const { className } = req.body;

    const existingClass = await Class.findOne({
      className
    });

    if (existingClass) {

      return res.status(400).json({
        message: "Class already exists"
      });

    }

    const newClass = new Class({
      className
    });

    await newClass.save();

    res.status(201).json({
      message: "Class created successfully",
      newClass
    });

  } catch (error) {

    res.status(500).json(error);

  }

};


exports.getClasses = async (req, res) => {

  try {

    const classes = await Class.find();

    res.json(classes);

  } catch (error) {

    res.status(500).json(error);

  }

};