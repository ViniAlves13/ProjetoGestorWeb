const express = require('express');
const router = express.Router();
const { login, getMe, renewPassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/renew-password', protect, renewPassword);

module.exports = router;
