import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    items: { type: Array, required: true },
    total: { type: Number, required: true },
    status: { type: String, default: 'Processing' },
    date: { type: String, required: true }
});

export default mongoose.model('Order', orderSchema);
