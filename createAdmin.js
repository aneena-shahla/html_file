const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URL);

async function createAdmin() {

  try {

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new User({
      name: "Admin",
      username: "admin",
      password: hashedPassword,
      role: "ADMIN"
    });

    await admin.save();

    console.log("Admin Created");

    process.exit();

  } catch (error) {
    console.log(error);
  }

}

createAdmin();