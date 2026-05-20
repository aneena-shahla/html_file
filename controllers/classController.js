const Class = require("../models/Class");

exports.createClass = async (req, res) => {

  try {

    console.log(req.body);

    const newClass = new Class({
      className: req.body.className
    });

    await newClass.save();

    res.status(201).json(newClass);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};

exports.getClasses = async (req, res) => {

  try {

    const classes = await Class.find();

    res.json(classes);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};