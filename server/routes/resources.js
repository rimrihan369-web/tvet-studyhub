const express = require('express');
const Resource = require('../models/Resource');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/resources - Public approved resources (with optional search & subject filter)
router.get('/', async (req, res) => {
  try {
    const { search, subject } = req.query;
    const filter = { status: 'approved' };

    if (subject && subject !== 'All') {
      filter.subject = subject;
    }
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    const resources = await Resource.find(filter)
      .populate('uploadedBy', 'name major')
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/resources/my - Logged-in student's own uploads
router.get('/my', protect, async (req, res) => {
  try {
    const resources = await Resource.find({ uploadedBy: req.user.id }).sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/resources/pending - Admin only: view pending approvals
router.get('/pending', protect, adminOnly, async (req, res) => {
  try {
    const resources = await Resource.find({ status: 'pending' })
      .populate('uploadedBy', 'name email major')
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/resources - Submit a new resource (starts as 'pending')
router.post('/', protect, async (req, res) => {
  try {
    const { title, subject, description, fileUrl, fileType } = req.body;
    const resource = await Resource.create({
      title,
      subject,
      description,
      fileUrl,
      fileType,
      uploadedBy: req.user.id,
    });
    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PATCH /api/resources/:id/status - Admin approves or rejects
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body; // 'approved' or 'rejected'
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const updated = await Resource.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Resource not found' });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/resources/:id - Owner or Admin can delete
router.delete('/:id', protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });

    if (resource.uploadedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed' });
    }

    await resource.deleteOne();
    res.json({ message: 'Resource deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;