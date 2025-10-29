import express from "express";
import {
  registerUser,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

// 🟢 Register user (POST)
router.post("/register", registerUser);

// 🔵 Get a specific user by ID (GET)
router.get("/:id", getUserById);

// 🟠 Update user details (PUT)
router.put("/:id", updateUser);

// 🔴 Delete a user (DELETE)
router.delete("/:id", deleteUser);
router.get("/:id", getUserById);


// Optional: Simple GET route for testing
router.get("/", (req, res) => {
  res.send("User API is working! Use Postman to test /register, /:id, etc.");
});

export default router;
