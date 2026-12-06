import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const email = process.env.ADMIN_EMAIL || 'admin@tournamenthub.com';
const password = process.env.ADMIN_PASSWORD || 'Admin123!';
const name = process.env.ADMIN_NAME || 'Tournament Hub Admin';

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    await existing.save();
    console.log(`Admin role confirmed for ${email}`);
  } else {
    await User.create({ name, email, password: await bcrypt.hash(password, 10), role: 'admin' });
    console.log(`Admin created: ${email}`);
  }
} finally {
  await mongoose.disconnect();
}
