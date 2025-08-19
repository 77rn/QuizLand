import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({ text: String }, { _id: false });

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: [optionSchema],
  correctIndex: { type: Number, required: true },
  topic: String,
  difficulty: { type: String, enum: ['easy','medium','hard'], default: 'easy' }
}, { timestamps: true });

export default mongoose.model('Question', questionSchema);
