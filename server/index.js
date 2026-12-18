const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const donationRoutes = require("./routes/donationRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to WinterAid API",
    status: "Running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "WinterAid server is healthy",
    database: "connected"
  });
});

app.use("/api/donations", donationRoutes);
app.use("/api/uploads", uploadRoutes);

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`WinterAid API running on port ${PORT}`);
  });
};

startServer();