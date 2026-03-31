const express = require('express');
const router = express.Router();
const { getOutrasInfo, createOutrasInfo, updateOutrasInfo, deleteOutrasInfo } = require('../controllers/outrasInfoController');
const { protect } = require('../middleware/auth');
const { isAdminOrAbove } = require('../middleware/roleCheck');

router.get('/:militarId', protect, getOutrasInfo);
router.post('/', protect, isAdminOrAbove, createOutrasInfo);
router.put('/:id', protect, isAdminOrAbove, updateOutrasInfo);
router.delete('/:id', protect, isAdminOrAbove, deleteOutrasInfo);

module.exports = router;
