import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function getUsers(_req, res) {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
}

export async function createUser(req, res) {
  const { name, email, password, role = 'user' } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
  if (!['user', 'organizer', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role.' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'Email already exists.' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10), role });
  res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
}

export async function updateUser(req, res) {
  const updates = {};
  if (req.body.name) updates.name = req.body.name;
  if (req.body.email) updates.email = req.body.email.toLowerCase();
  if (req.body.role && ['user', 'organizer', 'admin'].includes(req.body.role)) updates.role = req.body.role;
  if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 10);

  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json(user);
}

export async function deleteUser(req, res) {
  if (req.params.id === req.user.id) return res.status(400).json({ message: 'You cannot delete your own admin account.' });
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json({ message: 'User deleted.' });
}
