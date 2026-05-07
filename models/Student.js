const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  rollNumber: {
    type: String,
    required: true
  },

  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class"
  },

  divisionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Division"
  },

  photo: {
    type: String
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);