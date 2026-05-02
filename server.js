
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const app = express();


app.use(express.json());
connectDB();
app.use("/api", authRoutes);


app.listen(3000, () => {
  console.log("Server running on port 3000 ");
});