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
app.use("/complaint", complaintRoutes)

app.listen(3000, () => {
  console.log("Server running on port 3000");
});