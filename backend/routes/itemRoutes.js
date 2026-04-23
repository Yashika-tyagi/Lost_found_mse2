const express = require("express");
const Item = require("../models/Item");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Add item
router.post("/items", authMiddleware, async (req, res) => {
  try {
    const { itemName, description, type, location, date, contactInfo } = req.body;

    const item = await Item.create({
      user: req.student.id,
      itemName,
      description,
      type,
      location,
      date,
      contactInfo
    });

    res.status(201).json({
      message: "Item added successfully",
      item
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Get all items
router.get("/items", authMiddleware, async (req, res) => {
  try {
    const items = await Item.find().populate("user", "name email");
    res.status(200).json(items);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Search items by name
router.get("/items/search", authMiddleware, async (req, res) => {
  try {
    const { name } = req.query;

    const items = await Item.find({
      itemName: { $regex: name, $options: "i" }
    }).populate("user", "name email");

    res.status(200).json(items);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Get item by ID
router.get("/items/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("user", "name email");

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(item);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Update item
router.put("/items/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.user.toString() !== req.student.id) {
      return res.status(403).json({ message: "You can update only your own item" });
    }

    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    res.status(200).json({
      message: "Item updated successfully",
      updatedItem
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Delete item
router.delete("/items/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.user.toString() !== req.student.id) {
      return res.status(403).json({ message: "You can delete only your own item" });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;