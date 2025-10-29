import express from "express";
import {
  registerUser,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

// 🟢 Register user
router.post("/register", registerUser);

// 🔵 Get user by ID
router.get("/:id", getUserById);

// 🟠 Update user
router.put("/:id", updateUser);

// 🔴 Delete user
router.delete("/:id", deleteUser);

// 🟢 Test route
router.get("/", (req, res) => {
  res.send("User API is working! Use Postman to test /register, /:id, etc.");
});

export default router;
