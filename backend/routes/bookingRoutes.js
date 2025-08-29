const express = require("express");
const router = express.Router();
const {
  createBooking,
  getBookings,
  getBooking,
  updateBooking,
  deleteBooking,
  confirmBooking,
  cancelBooking,
} = require("../controllers/bookingController");

// Public
router.post("/", createBooking);

// Admin
router.get("/", getBookings);
router.get("/:id", getBooking);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

// Actions
router.put("/:id/confirm", confirmBooking);
router.put("/:id/cancel", cancelBooking);

module.exports = router;
