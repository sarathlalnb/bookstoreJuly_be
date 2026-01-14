// a file to configure databse and node.js

// import mongoose
const mongoose = require("mongoose");

// mongoose- connect - using connectionString
mongoose
  // added the project name in b/w /?
  .connect(process.env.connectionString)
  .then((res) => {
    console.log("Connected to mongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
