require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = "admin@crop.com";
  if (!(await User.findOne({ email }))) {
    await User.create({
      name: "Admin", email, role: "admin",
      password: await bcrypt.hash("Admin@123", 10),
    });
    console.log("Admin created: admin@crop.com / Admin@123");
  } else console.log("Admin already exists");
  process.exit();
})();