require("dotenv").config();

const express = require("express");
const cors = require("cors");

const roleRoutes = require("./routes/role");
const userRoutes = require("./routes/user");
const complaintRoutes = require("./routes/complaint");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/roles", roleRoutes);
app.use("/api/users", userRoutes);
app.use("/complaint", complaintRoutes);
app.use(express.urlencoded({limit: "50mb", extended: true}))

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(err.statusCode || 500).json({ error: err.message || "Internal server error" });
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});