const express = require('express');
const route = express.Router();
const services = require('../services/render');
const DrugDB = require('../model/model'); // model mongoose

// Render pages
route.get('/', services.home);
route.get('/manage', services.manage);
route.get('/dosage', services.dosage);
route.get('/purchase', services.purchase);
route.get('/add-drug', services.addDrug);
route.get('/update-drug', services.updateDrug);

// ================= CRUD API ================= //

// CREATE
route.post('/api/drugs', async (req, res) => {
  try {
    const drug = new DrugDB(req.body);
    const saved = await drug.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// READ (all or one)
route.get('/api/drugs/:id?', async (req, res) => {
  try {
    if (req.params.id) {
      const drug = await DrugDB.findById(req.params.id);
      if (!drug) return res.status(404).json({ message: "Not found" });
      return res.json(drug);
    }
    const drugs = await DrugDB.find();
    res.json(drugs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE
route.put('/api/drugs/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const updatedDrug = await DrugDB.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedDrug) {
      return res.status(404).json({ message: "Drug not found with id " + id });
    }

    res.json(updatedDrug);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Error updating drug", error: err.message });
  }
});

// DELETE
route.delete('/api/drugs/:id', async (req, res) => {
  try {
    const deleted = await DrugDB.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Drug deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// PURCHASE
route.post('/api/purchase', async (req, res) => {
  try {
    const { drugId, quantity } = req.body;

    // Kiểm tra input
    if (!drugId || !quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    // Tìm thuốc theo ID
    const drug = await DrugDB.findById(drugId);
    if (!drug) {
      return res.status(404).json({ message: "Drug not found" });
    }

    // Kiểm tra số pack còn lại
    if (drug.pack < quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    // Trừ số pack và lưu lại
    drug.pack -= quantity;
    await drug.save();

    res.json({
      message: `Purchased ${quantity} pack(s) of ${drug.name}`,
      updatedDrug: drug
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = route;
