

const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(__dirname));

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/status", (req, res) => {
  res.json({
    status: "online",
    server: "Nepal Universal Cloud Gaming"
  });
});

app.get("/gpu-status", (req, res) => {
  res.json({
    gpu_status: "not_connected",
    gpu_name: null,
    gaming_host: "not_ready",
    message: "Waiting for GPU gaming host"
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});

