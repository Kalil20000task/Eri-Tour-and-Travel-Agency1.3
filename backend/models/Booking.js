const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    travelType: { type: String }, // still useful if user picks travel type
    destination: { type: String },
    departureDate: { type: Date },
    returnDate: { type: Date },
    travelers: { type: Number, default: 1 },

    // Admin fields
    customerName: { type: String }, // combine first + last name if needed
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, required: true },
    phone: { type: String, required: true },

    package: { type: String }, // package name/label
    packageId: { type: String },

    travelDate: { type: Date },
    bookingDate: { type: Date, default: Date.now },

    guests: { type: Number, default: 1 },
    totalAmount: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "deposit", "paid"],
      default: "unpaid",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
