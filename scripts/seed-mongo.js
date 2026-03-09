import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import connectDB from '../config/db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, '../data/database.json');

const seedMongo = async () => {
    try {
        await connectDB();

        // Read local database.json
        const rawData = fs.readFileSync(DB_PATH, 'utf-8');
        const db = JSON.parse(rawData);

        // Clear existing data
        await Category.deleteMany();
        await Product.deleteMany();
        await Order.deleteMany();
        console.log('Existing MongoDB collections cleared.');

        // Insert new data
        if (db.categories?.length) {
            await Category.insertMany(db.categories);
            console.log('Categories imported.');
        }

        if (db.products?.length) {
            await Product.insertMany(db.products);
            console.log('Products imported.');
        }

        if (db.orders?.length) {
            await Order.insertMany(db.orders);
            console.log('Orders imported.');
        }

        console.log('MongoDB Seed successful!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedMongo();
