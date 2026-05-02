const jwt = require("jsonwebtoken");

const Account = require("../models/account");
const pool = require("../db");

const verifyToken = (req, res) => {
  const authHeader = req.get("Authorization");
  if (!authHeader) {
    const error = new Error("Not authenticated");
    error.statusCode = 401;
    throw error;
  }

  const token = authHeader.split(" ")[1];
  let decodedToken;
  try {
    decodedToken = jwt.verify(token, "access_secret");
  } catch (err) {
    err.statusCode = 500;
    throw err;
  }
  if (!decodedToken) {
    const error = new Error("Not authenticated");
    error.statusCode = 401;
    throw error;
  }

  console.log("decodedToken",decodedToken);

  return decodedToken.id;
};

exports.verifySeller = (req, res, next) => {
  const accountId = verifyToken(req, res);
  Account.findById(accountId)
    .then((account) => {
      if (!account) {
        const error = new Error("Internal server error");
        error.statusCode = 500;
        throw error;
      }
      if (account.role !== "ROLE_SELLER") {
        const error = new Error("Forbidden Access");
        error.statusCode = 403;
        throw error;
      }
      req.loggedInUserId = accountId;
      next();
    })
    .catch((err) => {
      if (!err.statusCode) err.statusCode = 500;
      next(err);
    });
};

// exports.verifyUser = (req, res, next) => {
//   const accountId = verifyToken(req, res);
//   Account.findById(accountId)
//     .then((account) => {
//       if (!account) {
//         const error = new Error("Internal server error");
//         error.statusCode = 500;
//         throw error;
//       }
//       if (account.role !== "ROLE_USER") {
//         const error = new Error("Forbidden Access");
//         error.statusCode = 403;
//         throw error;
//       }
//       req.loggedInUserId = accountId;
//       next();
//     })
//     .catch((err) => {
//       if (!err.statusCode) err.statusCode = 500;
//       next(err);
//     });
// };

exports.verifyUser = async (req, res, next) => {
  try {
    const userId = verifyToken(req, res);

    console.log("userId", userId);

    const result = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = result.rows[0];

    // optional role check
    // if (user.role !== "user") {
    //   return res.status(403).json({ message: "Forbidden Access" });
    // }

    req.user = user; // store user data
    next();

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
