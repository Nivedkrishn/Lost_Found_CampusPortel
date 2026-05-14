import mongoose from 'mongoose';
import User from './src/models/User.js';
import LostItem from './src/models/LostItem.js';
import FoundItem from './src/models/FoundItem.js';
import dotenv from 'dotenv';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/campus-lost-found');

    // Clear existing data
    await User.deleteMany({});
    await LostItem.deleteMany({});
    await FoundItem.deleteMany({});

    // Create sample users
    const users = await User.insertMany([
      { name: 'Alice Johnson', email: 'alice@campus.edu', password: '$2a$10$hashedpassword', role: 'user' },
      { name: 'Bob Smith', email: 'bob@campus.edu', password: '$2a$10$hashedpassword', role: 'user' },
      { name: 'Admin User', email: 'admin@campus.edu', password: '$2a$10$hashedpassword', role: 'admin' }
    ]);

    // Create sample lost items
    await LostItem.insertMany([
      {
        title: 'Blue Backpack',
        description: 'Lost my blue backpack with laptop inside',
        category: 'Accessories',
        location: 'Library',
        dateLost: new Date('2024-01-15'),
        tags: ['backpack', 'blue', 'laptop'],
        contact: 'alice@campus.edu',
        owner: users[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Blue+Backpack'
      },
      {
        title: 'iPhone 12',
        description: 'Black iPhone 12 lost in cafeteria',
        category: 'Electronics',
        location: 'Cafeteria',
        dateLost: new Date('2024-01-10'),
        tags: ['iphone', 'black', 'phone'],
        contact: 'bob@campus.edu',
        owner: users[1]._id,
        image: 'https://via.placeholder.com/300x200?text=iPhone+12'
      }
    ]);

    // Create sample found items
    await FoundItem.insertMany([
      {
        title: 'Red Wallet',
        notes: 'Found a red wallet with some cards',
        category: 'Accessories',
        location: 'Parking Lot',
        dateFound: new Date('2024-01-12'),
        tags: ['wallet', 'red', 'cards'],
        contact: 'alice@campus.edu',
        owner: users[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Red+Wallet'
      },
      {
        title: 'Black Umbrella',
        notes: 'Black umbrella left in classroom',
        category: 'Accessories',
        location: 'Classroom 101',
        dateFound: new Date('2024-01-08'),
        tags: ['umbrella', 'black'],
        contact: 'bob@campus.edu',
        owner: users[1]._id,
        image: 'https://via.placeholder.com/300x200?text=Black+Umbrella'
      }
    ]);

    console.log('Sample data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();