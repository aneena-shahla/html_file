const mongoose = require("mongoose");

const divisionSchema = new mongoose.Schema({

  divisionName: {
    type: String,
    required: true
  },

  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Division", divisionSchema);