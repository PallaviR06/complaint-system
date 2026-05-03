const express = require("express");
const router = express.Router();
const complaintController = require("../controllers/complaintController");
const cityController = require("../controllers/cityController");
const { verifyUser } = require("../middleware/auth");

router.get("/main-types", complaintController.getMainTypes);
router.get("/sub-types", complaintController.getSubTypes);
router.post("/add-complaint", verifyUser, complaintController.createComplaint);
router.get("/cities/:state_id", cityController.getCitiesByState);
router.get("/state", cityController.getAllState);
router.get("/all-complaints", verifyUser, complaintController.getAllComplaints);
router.get("/cities", cityController.getAllCities);
router.put("/status", complaintController.updateComplaintStatus);
router.get("/complaint-status-log", complaintController.getComplaintStatusLogs);

module.exports = router;
