const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("NEPAL UNIVERSAL CLOUD GAMING SERVER IS RUNNING!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Gaming server started on port " + PORT);
});
