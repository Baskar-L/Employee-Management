import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "./models/User.js";

dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);

  const existingUser = await User.findOne({
    email: "baskar@gmail.com",
  });

  if (existingUser) {
    console.log("User already exists");
    process.exit(0);
  }

  const hash = await bcrypt.hash(
    "baskar@123",
    10
  );

  await User.create({
    name: "Baskar",
    email: "baskar@gmail.com",
    password: hash,
  });

  console.log("✅ User Created Successfully");

  process.exit(0);

} catch (error) {

  console.error(error);

  process.exit(1);

}