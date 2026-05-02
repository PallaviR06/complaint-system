const pool = require("../db");

exports.getCitiesByState = async (req, res) => {
    try {
      const { state_id } = req.params;
  
      const result = await pool.query(
        "SELECT city_id, city_name FROM cities WHERE state_id = $1",
        [state_id]
      );
  
      res.status(200).json({
        success: true,
        data: result.rows,
      });

      console.log(result, "result");
    } catch (error) {
      console.error("Error fetching cities:", error);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  };


exports.getAllState = async (req, res) => {
    try {
      const { state_id } = req.params;
  
      const result = await pool.query(
        "SELECT * FROM states",
        []
      );
  
      res.status(200).json({
        success: true,
        data: result.rows,
      });

      console.log(result, "result");
    } catch (error) {
      console.error("Error fetching cities:", error);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  };

exports.getAllCities = async (req, res) => {
    try {  
      const result = await pool.query(
        "SELECT * FROM cities",
        []
      );
  
      res.status(200).json({
        success: true,
        data: result.rows,
      });

      console.log(result, "result");
    } catch (error) {
      console.error("Error fetching cities:", error);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  };