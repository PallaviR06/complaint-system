const jwt = require("jsonwebtoken");
const pool = require("../db");

const ACCESS_SECRET = process.env.ACCESS_SECRET || "access_secret";

exports.verifyUser = async (req, res, next) => {
  try {
    const authHeader = req.get("Authorization");
    if (!authHeader) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    let decodedToken;
    try {
      decodedToken = jwt.verify(token, ACCESS_SECRET);
    } catch (err) {
      return res.status(401).json({ error: "Invalid or expired token" });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [decodedToken.id]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "User not found" });
    }

    req.user = result.rows[0];
    next();
  } catch (err) {
    next(err);
  }
};
