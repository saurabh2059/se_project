require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user.model");

async function seed() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("DB Connected!");

  const hashedPassword = await bcrypt.hash("123456", 10);

  await User.create({
    name: "Admin",
    email: "admin@example.com",
    password: hashedPassword,
    role: "admin"
  });

  console.log("Admin User Created");

  process.exit();
}

seed();
