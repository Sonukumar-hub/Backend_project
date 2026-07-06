const express = require('express');
const router = express.Router();
const { sendMoney, getTransactionHistory } = require('../controller/transactionController');
const { protect } = require('../middleware/protect');

router.post('/send', protect, sendMoney);
router.get('/history', protect, getTransactionHistory);

module.exports = router;