require("dotenv").config();
const express = require("express");
const app = express();
const mainRoutes = require("./routes/indexRoutes");

const cors = require("cors");

const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", mainRoutes);

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
