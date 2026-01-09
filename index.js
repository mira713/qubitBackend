const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");
const { userRouter } = require("./router/userRouter");
const { leaveRouter } = require("./router/leaveRouter");
const { adminRouter } = require("./router/adminRouter");
const { authenticate } = require("./middleware/authenticate");
const port = process.env.PORT || 8080;

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET","POST","PUT","DELETE","PATCH"],
  allowedHeaders: ["Content-Type","Authorization"]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("welcome to my world");
});

app.use("/users", userRouter);
app.use(authenticate);
app.use("/leave", leaveRouter);
app.use("/admin", adminRouter);

app.listen(port, async () => {
  try {
    await db;
    console.log("Connected to DB");
  } catch (e) {
    console.log(e.message);
  }
  console.log(`Server is running on port ${port}`);
});
