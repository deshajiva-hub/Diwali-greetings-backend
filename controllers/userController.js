import User from "../models/User.js";

export const addUser = async (req, res) => {
  try {
    const { name, invitedBy } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });
    const user = await User.create({ name, invitedBy: invitedBy || null });
    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create user" });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};
