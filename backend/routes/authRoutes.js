const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

router.post('/register', register);
router.post('/login', login);

router.get('/admin/dashboard', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: `Welcome admin ${req.user.sub}` });
});

module.exports = router;
