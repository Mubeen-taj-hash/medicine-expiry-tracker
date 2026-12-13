const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);   // use Google and Cloudflare DNS

require("dotenv").config();   // reads the .env file
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());              // lets the React app call this server
app.use(express.json());      // reads JSON sent to the server

app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/api/medicines", require("./routes/medicines"));

// common error handling
app.use((err, req, res, next) => {
  const badInput = err.name === "ValidationError" || err.name === "CastError";
  res.status(badInput ? 400 : 500).json({
    message: badInput ? err.message : "Something went wrong",
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

const PORT = 5050;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));