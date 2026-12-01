const express = require('express');
const ctrl = require('../controllers/employeeController');

const router = express.Router();

router.route('/').get(ctrl.getEmployees).post(ctrl.createEmployee);
router.route('/:id').get(ctrl.getEmployee).put(ctrl.updateEmployee).delete(ctrl.deleteEmployee);

module.exports = router;
