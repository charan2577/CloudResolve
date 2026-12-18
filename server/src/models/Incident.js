const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },

    service: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },

    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
      default: 'Open'
    },

    category: {
      type: String,
      enum: [
        'Network',
        'Database',
        'Security',
        'Application',
        'Infrastructure',
        'Other'
      ],
      default: 'Other'
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    resolutionNotes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: ''
    },

    resolvedAt: {
      type: Date,
      default: null
    },

    statusHistory: [
      {
        status: {
          type: String,
          enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
          required: true
        },
        changedAt: {
          type: Date,
          default: Date.now
        },
        changedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

incidentSchema.index({ createdBy: 1, createdAt: -1 });
incidentSchema.index({ createdBy: 1, status: 1 });
incidentSchema.index({ createdBy: 1, priority: 1 });

module.exports = mongoose.model('Incident', incidentSchema);