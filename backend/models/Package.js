const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  destination: { type: String, required: true },
  duration: { type: String, required: true },
  maxGroup: { type: Number, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  bookings: { type: Number, default: 0 },
  description: { type: String },
  itinerary: { type: String },
  image: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);
