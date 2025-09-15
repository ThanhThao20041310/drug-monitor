const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,    // name là bắt buộc
    unique: true       // giá trị name phải duy nhất
  },
  dosage: {
    type: String,
    required: true     // dosage là bắt buộc
  },
  card: {
    type: Number,
    required: true     // card là bắt buộc
  },
  pack: {
    type: Number,
    required: true     // pack là bắt buộc
  },
  perDay: {
    type: Number,
    required: true     // perDay là bắt buộc
  }
});

// Dùng mongoose.models để tránh OverwriteModelError khi import nhiều lần
const DrugDB = mongoose.models.drugs || mongoose.model('drugs', schema);

module.exports = DrugDB;
