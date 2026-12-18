const express = require('express');
const { protect } = require('../middleware/authMiddleware');

const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
  getDashboardStats
} = require('../controllers/incidentController');

const router = express.Router();

// Protect all incident routes
router.use(protect);

// Dashboard statistics
router.get('/stats', getDashboardStats);

// Incident CRUD operations
router.get('/', getIncidents);
router.post('/', createIncident);

router.get('/:id', getIncidentById);
router.put('/:id', updateIncident);
router.delete('/:id', deleteIncident);

module.exports = router;