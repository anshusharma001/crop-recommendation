const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const sign = (u) =>
  jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

const clean = (u) => ({
  id: u._id, name: u.name, email: u.email,
  role: u.role, phone: u.phone || "", location: u.location || "",
});

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6)
      return res.status(400).json({ error: "Name, email and password (min 6 chars) required" });
    if (await User.findOne({ email: email.toLowerCase() }))
      return res.status(400).json({ error: "Email already registered" });
    const user = await User.create({
      name, email, password: await bcrypt.hash(password, 10), role: "user",
    });
    res.status(201).json({ token: sign(user), user: clean(user) });
  } catch (e) {
    res.status(500).json({ error: "Registration failed" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password)))
      return res.status(400).json({ error: "Wrong email or password" });
    if (role && user.role !== role)
      return res.status(403).json({ error: `This is not a ${role} account` });
    res.json({ token: sign(user), user: clean(user) });
  } catch (e) {
    res.status(500).json({ error: "Login failed" });
  }
};

exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(clean(user));
};

exports.updateMe = async (req, res) => {
  const { name, phone, location } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user.id, { name, phone, location }, { new: true }
  );
  res.json(clean(user));
};