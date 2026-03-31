const express = require('express');
const router = express.Router();
const { getMilitares, getMilitarById, updateMilitar, deleteMilitar } = require('../controllers/militarController');
const { protect } = require('../middleware/auth');
const { isAdminOrAbove, isSuperuser } = require('../middleware/roleCheck');

router.get('/', protect, getMilitares);
router.get('/:id', protect, getMilitarById);
router.put('/:id', protect, isAdminOrAbove, updateMilitar);
router.delete('/:id', protect, isSuperuser, deleteMilitar);

module.exports = router;
