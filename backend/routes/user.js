const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { verifyUser } = require("../middleware/auth");

router.post("/create-user", userController.createUser);
router.post("/login", userController.loginUser);
router.get("/all-officer", verifyUser, userController.getOfficer);
router.get("/all-users", verifyUser, userController.getUsers);
router.patch("/change-password", verifyUser, userController.changePassword);
router.put("/update-user/:id", verifyUser, userController.updateUser);
router.delete("/delete-user/:id", verifyUser, userController.deleteUser);

module.exports = router;
