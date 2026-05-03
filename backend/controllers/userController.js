const pool = require("../db");
const {userSchema, loginSchema} = require("../validation/userValidation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const ACCESS_SECRET = process.env.ACCESS_SECRET || "access_secret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refresh_secret";
const ACCESS_TTL = process.env.ACCESS_TOKEN_TTL || "8h";
const REFRESH_TTL = process.env.REFRESH_TOKEN_TTL || "7d";

exports.createUser = async (req, res, next) => {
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
    const { password: _pw, access_token: _at, refresh_token: _rt, ...safeUser } = result.rows[0];

    res.status(201).json({
      message: "User created successfully",
      data: safeUser,
    });
  } catch (err) {
    next(err);
  }
};

exports.loginUser = async (req, res, next) => {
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

    const accessToken = jwt.sign(
      { id: user.user_id, email: user.email_id },
      ACCESS_SECRET,
      { expiresIn: ACCESS_TTL }
    );

    const refreshToken = jwt.sign(
      { id: user.user_id },
      REFRESH_SECRET,
      { expiresIn: REFRESH_TTL }
    );

    await pool.query(
      `UPDATE users
       SET access_token = $1, refresh_token = $2
       WHERE user_id = $3`,
      [accessToken, refreshToken, user.user_id]
    );

    const { password: _pw, access_token: _at, refresh_token: _rt, ...safeUser } = user;

    res.json({
      message: "Login successful",
      data: {
        ...safeUser,
        access_token: accessToken,
        refresh_token: refreshToken,
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getOfficer = async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT user_id, first_name, last_name, email_id, role_id, country, state, city, phone_no, profile_image, created_at FROM users WHERE role_id = 1"
    );
    res.status(200).json({ success: true, data: result.rows });
  } catch (err) {
    next(err);
  }
};

exports.getUsers = async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT user_id, first_name, last_name, email_id, role_id, country, state, city, phone_no, profile_image, created_at FROM users WHERE role_id = 2"
    );
    res.status(200).json({ success: true, data: result.rows });
  } catch (err) {
    next(err);
  }
};

exports.changePassword = async (req, res, next) => {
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
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);

    if (req.user.user_id !== userId && req.user.role_id !== 3) {
      return res.status(403).json({ error: "Forbidden" });
    }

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
    const { password: _pw, access_token: _at, refresh_token: _rt, ...safeUser } = result.rows[0];

    res.json({
      message: "User updated successfully",
      data: safeUser,
    });

  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    if (req.user.user_id !== userId && req.user.role_id !== 3) {
      return res.status(403).json({ error: "Forbidden" });
    }

    // Check if user exists
    const userCheck = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [userId]
    );

    if (userCheck.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete user
    await pool.query("DELETE FROM users WHERE user_id = $1", [userId]);

    return res.status(200).json({
      message: "User deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};