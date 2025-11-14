import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

const router = Router();

// Seed default admin if not exists
router.post("/seed", async (_req, res) => {
  const username = process.env.ADMIN_USERNAME || "owner";
  const password = process.env.ADMIN_PASSWORD || "owner123";
  const existing = await Admin.findOne({ username });
  if (existing) return res.json({ ok: true, seeded: false });
  const passwordHash = await bcrypt.hash(password, 10);
  await Admin.create({ username, passwordHash });
  res.json({ ok: true, seeded: true, username });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, admin.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  res.json({ token });
});

router.post("/change-credentials", async (req, res) => {
  const { currentUsername, currentPassword, newUsername, newPassword } = req.body;
  const admin = await Admin.findOne({ username: currentUsername });
  if (!admin) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(currentPassword, admin.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  if (newUsername) admin.username = newUsername;
  if (newPassword) admin.passwordHash = await bcrypt.hash(newPassword, 10);
  await admin.save();
  res.json({ ok: true });
});

export default router;


