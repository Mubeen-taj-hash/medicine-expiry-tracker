const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
        quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: 0,
      validate: { validator: Number.isInteger, message: "Quantity must be a whole number" },
    },
    expiryDate: { type: Date, required: [true, "Expiry date is required"] },
    forWhom: { type: String, trim: true },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

// status is calculated each time, not stored
medicineSchema.virtual("status").get(function () {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const daysLeft = Math.ceil((this.expiryDate - today) / 86400000);

  if (daysLeft < 0) return "Expired";
  if (daysLeft <= 30) return "Expiring Soon";
  return "Safe";
});

module.exports = mongoose.model("Medicine", medicineSchema);