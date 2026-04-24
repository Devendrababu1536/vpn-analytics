const express = require("express");

const cors = require("cors");


const app = express();

app.use(cors());

app.use(express.json());


app.get("/health", (req, res) => {

  res.json({ status: "VPN Analytics API running" });

});


app.post("/session/create", (req, res) => {

  res.json({ message: "Session created" });

});


app.post("/session/delete", (req, res) => {

  res.json({ message: "Session deleted" });

});


app.listen(8080, () => {

  console.log("Backend running on port 8080");

});

