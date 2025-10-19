import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  message: { type: String, required: true },
  time: { type: String, default: () => new Date().toLocaleString() },
});

export default mongoose.model("Message", messageSchema);
