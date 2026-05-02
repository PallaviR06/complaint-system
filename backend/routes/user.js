const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { verifyUser } = require("../middleware/auth");

router.post("/create-user", userController.createUser);
router.post("/login", userController.loginUser);
router.get("/all-officer", userController.getOfficer);
router.get("/all-users", userController.getUsers);
router.patch("/change-password", verifyUser, userController.changePassword);
router.put("/update-user/:id", userController.updateUser);
router.delete('/delete-user/:id', userController.deleteUser);

module.exports = router;