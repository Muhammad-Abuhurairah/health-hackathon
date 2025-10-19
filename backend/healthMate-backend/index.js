import express from "express";
import dotenv from "dotenv";
dotenv.config();
import dbConnect from "./src/services/dbConnect.js";
import router from "./src/routes/index.js";

const app = express();
const port = 5000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);

dbConnect();
app.get("/", (req, res) => {
  res.send("backend listening on port " + port);
});

app.listen(port, () => {
  console.log("backend listening on port", port);
});
