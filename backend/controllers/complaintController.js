const pool = require("../db");

exports.getMainTypes = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM complaint_main_types ORDER BY id");
    res.status(200).json({ success: true, data: result.rows });
  } catch (err) {
    next(err);
  }
};

exports.getSubTypes = async (req, res, next) => {
  try {
    const { main_type_id } = req.query;
    const result = await pool.query(
      "SELECT * FROM complaint_sub_types WHERE main_type_id = $1 ORDER BY id",
      [main_type_id]
    );
    res.status(200).json({ success: true, data: result.rows });
  } catch (err) {
    next(err);
  }
};

exports.createComplaint = async (req, res, next) => {
  try {
    const {
      sub_type_id,
      main_type_id,
      description,
      date,
      address,
      victim_name,
      victim_age,
      victim_gender,
      state_id,
      city_id,
      main_type,
      sub_type,
    } = req.body;

    const userId = req.user.user_id;
    const status = "pending";

    const result = await pool.query(
      `INSERT INTO complaints
      (user_id, sub_type_id, main_type_id, description, status, date, address, victim_name, victim_age, victim_gender, state_id, city_id, main_type, sub_type)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      RETURNING *`,
      [
        userId,
        sub_type_id || null,
        main_type_id,
        description,
        status,
        date || null,
        address,
        victim_name,
        victim_age || null,
        victim_gender,
        state_id || null,
        city_id || null,
        main_type,
        sub_type,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllComplaints = async (req, res, next) => {
  try {
    const { user_id, role_id } = req.user;

    // Officers (role 1) and Admins (role 3) see everything; users see only their own
    const isPrivileged = role_id === 1 || role_id === 3;

    const result = isPrivileged
      ? await pool.query("SELECT * FROM complaints ORDER BY complaint_id DESC")
      : await pool.query(
          "SELECT * FROM complaints WHERE user_id = $1 ORDER BY complaint_id DESC",
          [user_id]
        );

    res.status(200).json({ success: true, data: result.rows });
  } catch (err) {
    next(err);
  }
};
