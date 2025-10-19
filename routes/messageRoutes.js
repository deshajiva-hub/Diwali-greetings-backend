import express from "express";
import { getMessages, addMessage } from "../controllers/messageController.js";

const router = express.Router();

// Get all messages
router.get("/", getMessages);

// Add a new message
router.post("/", addMessage);

export default router;
