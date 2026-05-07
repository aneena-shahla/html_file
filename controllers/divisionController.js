const Division = require("../models/Division");

exports.createDivision = async (req, res) => {

  try {

    const { divisionName, classId } = req.body;

    if (!divisionName || !classId) {

      return res.status(400).json({
        message: "divisionName and classId required"
      });

    }

    const division = new Division({
      divisionName,
      classId
    });

    await division.save();

    res.status(201).json({
      message: "Division created successfully",
      division
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }

};


exports.getDivisions = async (req, res) => {

  try {

    const divisions = await Division.find()
    .populate("classId");

    res.json(divisions);

  } catch (error) {

  console.log(error);

  res.status(500).json({
    error: error.message
  });

}

};