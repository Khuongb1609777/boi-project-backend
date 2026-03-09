import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import Category from './models/Category.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

dotenv.config();
connectDB(); // Connect to MongoDB

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'data/database.json');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Helper to normalize strings (remove Vietnamese accents and lowercase)
const normalizeString = (str) => {
    if (!str) return '';
    return str.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase();
};

// GET all products or filter by search/category
app.get('/api/products', async (req, res) => {
    try {
        const { category, search } = req.query;
        let queryObj = {};

        if (category) {
            queryObj.category = category;
        }

        let results = await Product.find(queryObj);

        if (search) {
            const queryName = normalizeString(search);
            results = results.filter(p => {
                const nameEn = normalizeString(p.name?.en);
                const nameVi = normalizeString(p.name?.vi);
                const cat = normalizeString(p.category);
                return nameEn.includes(queryName) ||
                    nameVi.includes(queryName) ||
                    cat.includes(queryName);
            });
        }

        res.json(results);
    } catch (e) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// GET a single product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findOne({ id: parseInt(req.params.id) });
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (e) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// GET categories
app.get('/api/categories', async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (e) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// GET orders
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (e) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// POST new order
app.post('/api/orders', async (req, res) => {
    try {
        const newOrder = new Order({
            id: `BOI-${Date.now()}`,
            items: req.body.items,
            total: req.body.total,
            status: 'Processing',
            date: new Date().toISOString()
        });
        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (e) {
        res.status(500).json({ message: 'Server Error', error: e.message });
    }
});

// --- SERVE FRONTEND ---
const frontendDist = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));

    // Catch-all: serve index.html for any non-API routes
    app.use((req, res, next) => {
        if (!req.url.startsWith('/api')) {
            res.sendFile(path.join(frontendDist, 'index.html'));
        } else {
            next();
        }
    });
}

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
