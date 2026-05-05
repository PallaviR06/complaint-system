const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { verifyUser } = require("../middleware/auth");

router.post("/create-user", userController.createUser);
router.post("/login", userController.loginUser);
router.post("/logout", userController.logoutUser);
router.get("/all-officer", userController.getOfficer);
router.get("/all-users", userController.getUsers);
router.patch("/change-password", verifyUser, userController.changePassword);
router.put("/update-user/:id", userController.updateUser);
router.delete('/delete-user/:id', userController.deleteUser);
router.post('/send-otp', userController.sendOtp);
router.post('/verify-otp', userController.verifyOtp);
router.post('/reset-password', userController.resetPassword);
router.post('/feedback', userController.createFeedback);
router.get('/get-feedback', userController.getFeedback);
router.post('/login-log', userController.createLoginLog);
router.get('/get-login-log', userController.getLoginLogs);

module.exports = router;