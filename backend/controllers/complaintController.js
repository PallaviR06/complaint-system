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