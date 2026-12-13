const express = require("express");
const Medicine = require("../models/Medicine");
const router = express.Router();

// view all, soonest expiry first
router.get("/", async (req, res) => {
  res.json(await Medicine.find().sort({ expiryDate: 1 }));
});

// add
router.post("/", async (req, res) => {
  res.status(201).json(await Medicine.create(req.body));
});

// edit
router.put("/:id", async (req, res) => {
  const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!medicine) return res.status(404).json({ message: "Medicine not found" });
  res.json(medicine);
});

// delete
router.delete("/:id", async (req, res) => {
  const medicine = await Medicine.findByIdAndDelete(req.params.id);
  if (!medicine) return res.status(404).json({ message: "Medicine not found" });
  res.json({ message: "Medicine deleted" });
});

module.exports = router;

