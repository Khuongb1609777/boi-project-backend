import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    name: {
        en: { type: String, required: true },
        vi: { type: String, required: true }
    },
    price: { type: String, required: true },
    category: { type: String, required: true },
    img: { type: String, required: true },
    description: {
        en: { type: String, required: true },
        vi: { type: String, required: true }
    }
});

export default mongoose.model('Product', productSchema);
