const pool = require("../db");

exports.createRole = async (req, res) => {
  const { name, description } = req.body;

  const result = await pool.query(
    "INSERT INTO roles(name, description) VALUES($1, $2) RETURNING *",
    [name, description]
  );

  res.json(result.rows[0]);
};

exports.getRoles = async (req, res) => {
  const result = await pool.query("SELECT * FROM roles");
  res.json(result.rows);
};

exports.getRoleById = async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    "SELECT * FROM roles WHERE role_id=$1",
    [id]
  );

  res.json(result.rows[0]);
};

exports.updateRole = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const result = await pool.query(
    "UPDATE roles SET name=$1 WHERE role_id=$2 RETURNING *",
    [name, id]
  );

  res.json(result.rows[0]);
};

exports.deleteRole = async (req, res) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM roles WHERE role_id=$1",
    [id]
  );

  res.json({ message: "Role deleted" });
};