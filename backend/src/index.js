const express=require("express");
const dotenv=require("dotenv").config();
const dbConnect=require("./config/dbConnect.js");
const authRoutes=require("./routes/authRoutes.js");
const userRoutes=require("./routes/userRoutes.js");
const salaryRoutes=require("./routes/salaryRoutes.js");
const cors = require("cors");

const app = express(); //create a express app

//Middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  credentials: true // allow cookies, sessions, etc.
}));


//Connect to mongodb
dbConnect();

//Routes
app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/salary",salaryRoutes);

const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
  console.log(`Server is running at PORT`);
});
