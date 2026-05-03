const pool = require("../db");
const {userSchema, loginSchema} = require("../validation/userValidation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.createUser = async (req, res) => {
  try {
    const { error } = userSchema.validate(req.body);
    if (error)
      return res.status(400).json({ error: error.details[0].message });

    const {
      first_name,
      last_name,
      email_id,
      password,
      role_id,
      country,
      state,
      city,
      phone_no
    } = req.body;

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email_id = $1",
      [email_id]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        error: "User already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
      INSERT INTO users 
      (first_name, last_name, email_id, password, role_id, country, state, city, phone_no) 
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8, $9)
      RETURNING *;
    `;

    const values = [
      first_name,
      last_name,
      email_id,
      hashedPassword,
      role_id,
      country,
      state,
      city,
      phone_no
    ];

    const result = await pool.query(query, values);

    res.status(201).json({
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error)
      return res.status(400).json({ error: error.details[0].message });

    const { email_id, password } = req.body;

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email_id = $1",
      [email_id]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = userResult.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // 🔐 Access Token (short expiry)
    const accessToken = jwt.sign(
      { id: user.user_id, email: user.email_id },
      "access_secret",
      { expiresIn: "8h" }
    );

    // 🔄 Refresh Token (long expiry)
    const refreshToken = jwt.sign(
      { id: user.user_id },
      "refresh_secret",
      { expiresIn: "7d" }
    );

    // Save tokens in DB
    await pool.query(
      `UPDATE users 
       SET access_token = $1, refresh_token = $2 
       WHERE user_id = $3`,
      [accessToken, refreshToken, user.user_id]
    );

    res.json({
      message: "Login successful",
      data: {
        ...user,
        access_token: accessToken,
        refresh_token: refreshToken,
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.getOfficer = async (req, res) => {
  const result = await pool.query("SELECT * FROM users WHERE role_id IN (1, 2)");
  res.status(201).json({
    success: true,
    data: result.rows,
  });
};

exports.getUsers = async (req, res) => {
  const result = await pool.query("SELECT * FROM users WHERE role_id = 2");
  res.status(201).json({
    success: true,
    data: result.rows,
  });
};

exports.changePassword = async (req, res) => {
  try {

    const userId = req.user.user_id;
    const { oldPassword, newPassword } = req.body;

    // 🔹 1. Get user from DB
    const userQuery = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [userId]
    );

    const user = userQuery.rows[0];

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔹 2. Compare old password
    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    // 🔹 3. Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 🔹 4. Update password in DB
    await pool.query(
      "UPDATE users SET password = $1 WHERE user_id = $2",
      [hashedPassword, userId]
    );

    res.json({ message: "Password updated successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const { first_name, last_name, email_id, state, city, phone_no, profile_image } = req.body;

    // 🔹 1. Check user exists
    const userCheck = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [userId]
    );

    if (userCheck.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    // 🔹 2. Check duplicate email (if changed)
    if (email_id) {
      const emailCheck = await pool.query(
        "SELECT * FROM users WHERE email_id = $1 AND user_id != $2",
        [email_id, userId]
      );

      if (emailCheck.rows.length > 0) {
        return res.status(400).json({
          error: "Email already exists",
        });
      }
    }

    // 🔹 3. Update only required fields
    const updateQuery = `
      UPDATE users SET
        first_name = $1,
        last_name = $2,
        email_id = $3,
        state = $4,
        city = $5,
        phone_no = $6,
        profile_image = $7
      WHERE user_id = $8
      RETURNING *;
    `;

    const values = [
      first_name,
      last_name,
      email_id,
      state,
      city,
      phone_no,
      profile_image,
      userId,
    ];

    const result = await pool.query(updateQuery, values);

    res.json({
      message: "User updated successfully",
      data: result.rows[0],
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// controllers/userController.js
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // Check if user exists
    const userCheck = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [userId]
    );

    if (userCheck.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete user
    await pool.query("DELETE FROM users WHERE user_id = $1", [userId]);

    return res.status(200).json({
      message: "User deleted successfully",
    });

  } catch (error) {
    console.error("Delete User Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};