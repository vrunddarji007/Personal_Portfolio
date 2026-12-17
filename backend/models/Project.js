const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  iconKey: { type: String, default: 'rocket' },
  emoji: { type: String, default: '🚀' },
  gradient: { type: String, default: 'linear-gradient(135deg,#1a0533,#2d1b69,#0f3a6e)' },
  stack: [{ type: String }],
  features: [{ type: String }],
  liveUrl: { type: String, default: '#' },
  githubUrl: { type: String, default: '#' },
  ctaLabel: { type: String, default: 'Live Demo ↗' },
  order: { type: Number, default: 0 },
  category: { type: String, default: 'fullstack', enum: ['react', 'angular', 'fullstack', 'all'] },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
