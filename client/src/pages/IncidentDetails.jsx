import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  Clock3,
  Server,
  Tag,
  ShieldAlert,
  FileText,
  CheckCircle2,
  AlertTriangle,
  LoaderCircle,
  Activity,
  Hash,
  RefreshCw,
} from 'lucide-react';

import toast from 'react-hot-toast';

import {
  incidentService,
  getErrorMessage,
} from '../services/api';

const STATUSES = [
  'Open',
  'In Progress',
  'Resolved',
  'Closed',
];

function formatDate(date) {
  if (!date) return 'Not available';

  return new Date(date).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function StatusBadge({ status }) {
  return (
    <span
      className={`status-badge status-${status
        .toLowerCase()
        .replace(/\s+/g, '-')}`}
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  return (
    <span
      className={`priority-badge priority-${priority.toLowerCase()}`}
    >
      {priority}
    </span>
  );
}

function DetailItem({ icon: Icon, label, children }) {
  return (
    <div className="detail-item">

      <div className="detail-item-icon">
        <Icon size={20} />
      </div>

      <div>
        <span className="detail-label">{label}</span>

        <div className="detail-value">
          {children}
        </div>
      </div>

    </div>
  );
}

export default function IncidentDetails() {
  const { id } = useParams();

  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Retrieve incident details
  useEffect(() => {
    let active = true;

    const fetchIncident = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await incidentService.getById(id);

        if (active) {
          setIncident(response.data.data);
          setSelectedStatus(response.data.data.status);
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchIncident();

    return () => {
      active = false;
    };
  }, [id]);

  // Quick status update
  const handleStatusUpdate = async () => {
    if (!incident || selectedStatus === incident.status) {
      return;
    }

    setUpdating(true);

    try {
      const response = await incidentService.update(id, {
        status: selectedStatus,
      });

      setIncident(response.data.data);
      setSelectedStatus(response.data.data.status);

      toast.success('Incident status updated successfully.');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setUpdating(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="page-loading">

        <LoaderCircle
          size={36}
          className="spinner"
        />

        <h3>Loading incident details...</h3>

        <p>Retrieving incident information.</p>

      </div>
    );
  }

  // Error state
  if (error || !incident) {
    return (
      <div className="page-error">

        <AlertTriangle size={40} />

        <h3>Unable to load incident</h3>

        <p>{error || 'Incident not found.'}</p>

        <Link
          to="/incidents"
          className="primary-button"
        >
          <ArrowLeft size={18} />
          Back to Incidents
        </Link>

      </div>
    );
  }

  const history = incident.statusHistory || [];

  return (
    <div className="incident-details-page">

      {/* Back navigation */}
      <Link
        to="/incidents"
        className="back-link"
      >
        <ArrowLeft size={19} />
        Back to Incidents
      </Link>

      {/* Incident heading */}
      <section className="page-heading">

        <div>

          <div className="incident-reference">
            <Hash size={16} />

            INC-{incident._id.slice(-6).toUpperCase()}
          </div>

          <h2>{incident.title}</h2>

          <div className="incident-heading-badges">

            <PriorityBadge
              priority={incident.priority}
            />

            <StatusBadge
              status={incident.status}
            />

          </div>

        </div>

        <Link
          to={`/incidents/${incident._id}/edit`}
          className="primary-button"
        >
          <Pencil size={18} />
          Edit Incident
        </Link>

      </section>

      <div className="details-grid">

        {/* Main incident information */}
        <div className="details-main">

          {/* Description */}
          <section className="detail-card">

            <div className="form-section-heading">

              <div className="form-section-icon">
                <FileText size={23} />
              </div>

              <div>
                <h3>Incident Description</h3>
                <p>Overview of the reported issue</p>
              </div>

            </div>

            <p className="incident-description">
              {incident.description}
            </p>

          </section>

          {/* Incident metadata */}
          <section className="detail-card">

            <div className="form-section-heading">

              <div className="form-section-icon">
                <Activity size={23} />
              </div>

              <div>
                <h3>Incident Information</h3>
                <p>Service, classification and timestamps</p>
              </div>

            </div>

            <div className="detail-info-grid">

              <DetailItem
                icon={Server}
                label="Affected Service"
              >
                {incident.service}
              </DetailItem>

              <DetailItem
                icon={Tag}
                label="Category"
              >
                {incident.category}
              </DetailItem>

              <DetailItem
                icon={ShieldAlert}
                label="Priority"
              >
                <PriorityBadge
                  priority={incident.priority}
                />
              </DetailItem>

              <DetailItem
                icon={Activity}
                label="Current Status"
              >
                <StatusBadge
                  status={incident.status}
                />
              </DetailItem>

              <DetailItem
                icon={CalendarDays}
                label="Created At"
              >
                {formatDate(incident.createdAt)}
              </DetailItem>

              <DetailItem
                icon={Clock3}
                label="Last Updated"
              >
                {formatDate(incident.updatedAt)}
              </DetailItem>

              <DetailItem
                icon={CheckCircle2}
                label="Resolved At"
              >
                {incident.resolvedAt
                  ? formatDate(incident.resolvedAt)
                  : 'Not resolved yet'}
              </DetailItem>

            </div>

          </section>

          {/* Resolution notes */}
          <section className="detail-card">

            <div className="form-section-heading">

              <div className="form-section-icon">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <h3>Resolution Notes</h3>
                <p>Investigation findings and actions taken</p>
              </div>

            </div>

            {incident.resolutionNotes ? (

              <p className="incident-description">
                {incident.resolutionNotes}
              </p>

            ) : (

              <div className="notes-empty">

                <FileText size={30} />

                <p>No resolution notes have been added.</p>

                <Link
                  to={`/incidents/${incident._id}/edit`}
                  className="text-link"
                >
                  Add Resolution Notes
                </Link>

              </div>

            )}

          </section>

        </div>

        {/* Right sidebar */}
        <div className="details-sidebar">

          {/* Quick status update */}
          <section className="detail-card">

            <div className="section-heading">

              <div>
                <h3>Update Status</h3>
                <p>Manage incident progress</p>
              </div>

            </div>

            <div className="form-group">

              <label htmlFor="quick-status">
                Incident Status
              </label>

              <select
                id="quick-status"
                value={selectedStatus}
                onChange={(event) =>
                  setSelectedStatus(event.target.value)
                }
                disabled={updating}
              >

                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}

              </select>

            </div>

            <button
              className="primary-button full-width"
              onClick={handleStatusUpdate}
              disabled={
                updating ||
                selectedStatus === incident.status
              }
            >

              {updating ? (

                <>
                  <LoaderCircle
                    size={18}
                    className="spinner"
                  />
                  Updating...
                </>

              ) : (

                <>
                  <RefreshCw size={18} />
                  Update Status
                </>

              )}

            </button>

          </section>

          {/* Status history timeline */}
          <section className="detail-card">

            <div className="section-heading">

              <div>
                <h3>Incident Timeline</h3>
                <p>Complete status change history</p>
              </div>

            </div>

            {history.length > 0 ? (

              <div className="incident-timeline">

                {history.map((entry, index) => (

                  <div
                    key={entry._id || index}
                    className="timeline-item"
                  >

                    <div
                      className={`timeline-dot timeline-${entry.status
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                    />

                    <div className="timeline-content">

                      <StatusBadge status={entry.status} />

                      <h4>
                        {index === 0
                          ? 'Incident created'
                          : `Status changed to ${entry.status}`}
                      </h4>

                      <p>
                        {formatDate(entry.changedAt)}
                      </p>

                      {index === history.length - 1 && (
                        <span className="timeline-current">
                          Latest status
                        </span>
                      )}

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <p className="muted-text">
                No status history available.
              </p>

            )}

          </section>

        </div>

      </div>

    </div>
  );
}