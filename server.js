import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'data/database.json');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Helper to read DB
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        return { categories: [], products: [], orders: [] };
    }
};

// Helper to write DB
const writeDB = (data) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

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
app.get('/api/products', (req, res) => {
    const { category, search } = req.query;
    const db = readDB();
    let results = db.products;

    if (category) {
        results = results.filter(p => p.category === category);
    }

    if (search) {
        const query = normalizeString(search);
        results = results.filter(p => {
            const nameEn = normalizeString(p.name?.en);
            const nameVi = normalizeString(p.name?.vi);
            const cat = normalizeString(p.category);
            return nameEn.includes(query) ||
                nameVi.includes(query) ||
                cat.includes(query);
        });
    }

    res.json(results);
});

// GET a single product by ID
app.get('/api/products/:id', (req, res) => {
    const db = readDB();
    const product = db.products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// GET categories
app.get('/api/categories', (req, res) => {
    const db = readDB();
    res.json(db.categories);
});

// POST new order
app.get('/api/orders', (req, res) => {
    const db = readDB();
    res.json(db.orders);
});

app.post('/api/orders', (req, res) => {
    const db = readDB();
    const newOrder = {
        id: `BOI-${Date.now()}`,
        items: req.body.items,
        total: req.body.total,
        status: 'Processing',
        date: new Date().toISOString()
    };
    db.orders.push(newOrder);
    writeDB(db);
    res.status(201).json(newOrder);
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
