const mongoose = require('mongoose');
const Incident = require('../models/Incident');

const priorities = ['Low', 'Medium', 'High', 'Critical'];
const statuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
const categories = [
  'Network',
  'Database',
  'Security',
  'Application',
  'Infrastructure',
  'Other'
];

// Allowed incident fields
const allowedFields = [
  'title',
  'description',
  'service',
  'priority',
  'status',
  'category',
  'resolutionNotes'
];

// Extract permitted fields only
function getIncidentFields(body) {
  const fields = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      fields[field] = body[field];
    }
  }

  return fields;
}

// Validate incident input
function validateIncident(data, creating = false) {
  const requiredFields = ['title', 'description', 'service'];

  for (const field of requiredFields) {
    if (creating || data[field] !== undefined) {
      if (
        typeof data[field] !== 'string' ||
        !data[field].trim()
      ) {
        return `${field} is required and must be a string`;
      }
    }
  }

  for (const field of allowedFields) {
    if (
      data[field] !== undefined &&
      typeof data[field] !== 'string'
    ) {
      return `${field} must be a string`;
    }
  }

  if (
    data.priority !== undefined &&
    !priorities.includes(data.priority)
  ) {
    return 'Invalid priority';
  }

  if (
    data.status !== undefined &&
    !statuses.includes(data.status)
  ) {
    return 'Invalid status';
  }

  if (
    data.category !== undefined &&
    !categories.includes(data.category)
  ) {
    return 'Invalid category';
  }

  return null;
}

// Handle controller errors
function handleError(res, error) {
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: Object.values(error.errors)
        .map(item => item.message)
        .join('; ')
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: 'Invalid incident ID'
    });
  }

  return res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
}

// 1. Create an incident
exports.createIncident = async (req, res) => {
  try {
    const data = getIncidentFields(req.body || {});
    const validationError = validateIncident(data, true);

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: validationError
      });
    }

    const status = data.status || 'Open';

    const incident = await Incident.create({
      ...data,
      status,
      createdBy: req.user._id,

      resolvedAt: ['Resolved', 'Closed'].includes(status)
        ? new Date()
        : null,

      statusHistory: [
        {
          status,
          changedBy: req.user._id
        }
      ]
    });

    return res.status(201).json({
      success: true,
      data: incident
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// 2. Get all incidents with search and filters
exports.getIncidents = async (req, res) => {
  try {
    const filter = {
      createdBy: req.user._id
    };

    const { status, priority, category, search } = req.query;

    if (status && status !== 'All') {
      if (!statuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status filter'
        });
      }

      filter.status = status;
    }

    if (priority && priority !== 'All') {
      if (!priorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid priority filter'
        });
      }

      filter.priority = priority;
    }

    if (category && category !== 'All') {
      if (!categories.includes(category)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid category filter'
        });
      }

      filter.category = category;
    }

    if (typeof search === 'string' && search.trim()) {
      const escapedSearch = search
        .trim()
        .slice(0, 100)
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      const regex = new RegExp(escapedSearch, 'i');

      filter.$or = [
        { title: regex },
        { description: regex },
        { service: regex }
      ];
    }

    const incidents = await Incident.find(filter)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// 3. Get a single incident
exports.getIncidentById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid incident ID'
      });
    }

    const incident = await Incident.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!incident) {
      return res.status(404).json({
        success: false,
        error: 'Incident not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: incident
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// 4. Update an incident
exports.updateIncident = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid incident ID'
      });
    }

    const data = getIncidentFields(req.body || {});

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No valid update fields provided'
      });
    }

    const validationError = validateIncident(data);

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: validationError
      });
    }

    const incident = await Incident.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!incident) {
      return res.status(404).json({
        success: false,
        error: 'Incident not found'
      });
    }

    const previousStatus = incident.status;

    Object.assign(incident, data);

    if (incident.status !== previousStatus) {
      incident.statusHistory.push({
        status: incident.status,
        changedBy: req.user._id,
        changedAt: new Date()
      });

      if (['Resolved', 'Closed'].includes(incident.status)) {
        if (!incident.resolvedAt) {
          incident.resolvedAt = new Date();
        }
      } else {
        incident.resolvedAt = null;
      }
    }

    await incident.save();

    return res.status(200).json({
      success: true,
      data: incident
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// 5. Delete an incident
exports.deleteIncident = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid incident ID'
      });
    }

    const incident = await Incident.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!incident) {
      return res.status(404).json({
        success: false,
        error: 'Incident not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Incident deleted successfully'
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// 6. Dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const incidents = await Incident.find({
      createdBy: req.user._id
    }).lean();

    const stats = {
      total: incidents.length,
      open: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0,
      critical: 0,

      byPriority: {
        Low: 0,
        Medium: 0,
        High: 0,
        Critical: 0
      },

      byCategory: {
        Network: 0,
        Database: 0,
        Security: 0,
        Application: 0,
        Infrastructure: 0,
        Other: 0
      }
    };

    for (const incident of incidents) {
      if (incident.status === 'Open') stats.open++;
      if (incident.status === 'In Progress') stats.inProgress++;
      if (incident.status === 'Resolved') stats.resolved++;
      if (incident.status === 'Closed') stats.closed++;
      if (incident.priority === 'Critical') stats.critical++;

      stats.byPriority[incident.priority]++;
      stats.byCategory[incident.category]++;
    }

    stats.resolutionRate = stats.total
      ? Math.round(
          ((stats.resolved + stats.closed) / stats.total) * 100
        )
      : 0;

    stats.recentIncidents = [...incidents]
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )
      .slice(0, 5);

    return res.status(200).json({
      success: true,
      data: stats
    });

  } catch (error) {
    return handleError(res, error);
  }
};