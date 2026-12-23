
const express = require("express");
const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/", (req, res) => {
  res.send("NEPAL UNIVERSAL CLOUD GAMING SERVER IS RUNNING!");
});

app.get("/status", (req, res) => {
  res.json({
    status: "online",
    server: "Nepal Universal Cloud Gaming"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
app.get("/gpu-status", (req, res) => {
  res.json({
    gpu_status: "not_connected",
    gpu_name: null,
    gaming_host: "not_ready",
    message: "Waiting for GPU gaming host"
  });
});

