const express = require("express");

const app = express();

app.get("/", async (req, res) => {
  await new Promise((r) => setTimeout(r, 200));

  res.send("Tracing Working");
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});
