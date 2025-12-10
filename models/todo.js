const mongoose = require('mongoose');


const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  dueDate: Date,
  priority: { type: Number, default: 3 },
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model('todo', todoSchema);
