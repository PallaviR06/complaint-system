const pool = require("../db");

exports.getCitiesByState = async (req, res, next) => {
  try {
    const { state_id } = req.params;
    const result = await pool.query(
      "SELECT city_id, city_name FROM cities WHERE state_id = $1 ORDER BY city_name",
      [state_id]
    );
    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

exports.getAllState = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM states ORDER BY state_name");
    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

exports.getAllCities = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM cities ORDER BY city_name");
    res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};
