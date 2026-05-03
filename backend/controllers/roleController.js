const pool = require("../db");

exports.createRole = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const result = await pool.query(
      "INSERT INTO roles(name, description) VALUES($1, $2) RETURNING *",
      [name, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.getRoles = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM roles ORDER BY role_id");
    res.status(200).json(result.rows);
  } catch (err) {
    next(err);
  }
};

exports.getRoleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM roles WHERE role_id=$1",
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.updateRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const result = await pool.query(
      "UPDATE roles SET name=$1 WHERE role_id=$2 RETURNING *",
      [name, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.deleteRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM roles WHERE role_id=$1", [id]);
    res.status(200).json({ message: "Role deleted" });
  } catch (err) {
    next(err);
  }
};
