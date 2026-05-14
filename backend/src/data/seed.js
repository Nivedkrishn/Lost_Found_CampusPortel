import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    const password = await bcrypt.hash('Admin@123', 12);
    await User.create({ name: 'Campus Admin', email: 'admin@campusportal.com', password, role: 'admin' });
    console.log('Seed completed. Admin user created.');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
