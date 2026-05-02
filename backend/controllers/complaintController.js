const pool = require("../db");

exports.getMainTypes = async (req, res) => {
    const result = await pool.query("SELECT * FROM complaint_main_types");
    // res.json(result.rows);
    res.status(201).json({
      success: true,
      data: result.rows,
    });
  };

  exports.getSubTypes = async (req, res) => {
    const { main_type_id } = req.query;
  
    const result = await pool.query(
      "SELECT * FROM complaint_sub_types WHERE main_type_id = $1",
      [main_type_id]
    );
  
    res.status(201).json({
      success: true,
      data: result.rows,
    });
  };

  exports.createComplaint = async (req, res) => {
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
        user_id,
        main_type,
        sub_type,
      } = req.body;
  
  
      // default status
      const status = "pending";
  
      const result = await pool.query(
        `INSERT INTO complaints 
        (user_id, sub_type_id, main_type_id, description, status, date, address, victim_name, victim_age, victim_gender, state_id, city_id, main_type, sub_type) 
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12, $13, $14) 
        RETURNING *`,
        [
          user_id,
          sub_type_id,
          main_type_id,
          description,
          status,
          date,
          address,
          victim_name,
          victim_age,
          victim_gender,
          state_id,
          city_id,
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
      console.error("Error creating complaint:", error);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  };

  exports.getAllComplaints = async (req, res) => {
    const result = await pool.query("SELECT * FROM complaints");
    // res.json(result.rows);
    res.status(201).json({
      success: true,
      data: result.rows,
    });
  };
