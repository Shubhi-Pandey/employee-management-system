// Optional: node seed.js  -> inserts sample employees
require('dotenv').config();
const mongoose = require('mongoose');
const Employee = require('./models/Employee');

const data = [
  { name: 'Aarav Sharma', email: 'aarav@company.com', phone: '9876543210', department: 'Engineering', designation: 'Software Engineer', joiningDate: '2023-03-15', status: 'Active' },
  { name: 'Priya Singh', email: 'priya@company.com', phone: '9876501234', department: 'HR', designation: 'HR Manager', joiningDate: '2022-07-01', status: 'Active' },
  { name: 'Rohan Mehta', email: 'rohan@company.com', phone: '9811122233', department: 'Finance', designation: 'Accountant', joiningDate: '2021-11-20', status: 'Inactive' },
  { name: 'Sneha Kapoor', email: 'sneha@company.com', phone: '9922334455', department: 'Design', designation: 'UI/UX Designer', joiningDate: '2024-01-10', status: 'Active' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Employee.deleteMany();
  await Employee.insertMany(data);
  console.log('Seeded', data.length, 'employees');
  process.exit(0);
})();
