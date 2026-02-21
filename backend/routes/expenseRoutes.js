const express = require('express');
const router = express.Router();
const { getExpenses, addExpense, updateExpense } = require('../controllers/expenseController');

router.get('/', getExpenses);
router.post('/', addExpense);
router.put('/:id', updateExpense);

module.exports = router;
