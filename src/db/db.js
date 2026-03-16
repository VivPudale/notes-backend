const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to Mongodb successfully");
  } catch (error) {
    console.log("Error in connecting Mongodb", error.message);
  }
};

module.exports = connectDB;
