import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: {
    en: { type: String, required: true },
    vi: { type: String, required: true }
  },
  img: { type: String, required: true }
});

export default mongoose.model('Category', categorySchema);
