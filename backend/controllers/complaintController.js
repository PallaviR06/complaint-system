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
      const status = "Complaint logged";
  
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

  // exports.updateComplaintStatus = async (req, res) => {
  //   try {
  //     const { id, status } = req.body;
  
  //     const result = await pool.query(
  //       "UPDATE complaints SET status=$1 WHERE id=$2 RETURNING *",
  //       [status, id]
  //     );
  
  //     res.json({
  //       success: true,
  //       message: "Status updated",
  //       data: result.rows[0],
  //     });
  //   } catch (err) {
  //     res.status(500).json({
  //       success: false,
  //       message: err.message,
  //     });
  //   }
  // };

  exports.updateComplaintStatus = async (req, res) => {
    try {
      const { id, status, discard_reason, officer_username } = req.body;
  
      let query = "";
      let values = [];
  
      // If discard → update both status + reason
      if (status === "Discarded") {
        query = `
          UPDATE complaints 
          SET status = $1, discard_reason = $2 
          WHERE id = $3 
          RETURNING *`;
        values = [status, discard_reason, id];
      } 
      // Normal status update
      else {
        query = `
          UPDATE complaints 
          SET status = $1 
          WHERE id = $2 
          RETURNING *`;
        values = [status, id];
      }

      await pool.query(
        `INSERT INTO complaint_status_log 
         (complaint_status, officer_username, complaint_id) 
         VALUES ($1, $2, $3)`,
        [status, officer_username, id]
      );
  
      const result = await pool.query(query, values);
  
      res.json({
        success: true,
        message: "Status updated",
        data: result.rows[0],
      });
  
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

  exports.getComplaintStatusLogs = async (req, res) => {
    try {
  
      const result = await pool.query(
        `SELECT * 
         FROM complaint_status_log 
         ORDER BY update_time ASC`,
        []
      );
  
      res.json({
        success: true,
        data: result.rows,
      });
  
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };