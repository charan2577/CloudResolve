import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Plus,
  Search,
  Filter,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  Inbox,
  LoaderCircle,
  AlertTriangle,
  X,
} from 'lucide-react';

import toast from 'react-hot-toast';

import {
  incidentService,
  getErrorMessage,
} from '../services/api';

const PRIORITIES = [
  'Low',
  'Medium',
  'High',
  'Critical',
];

const STATUSES = [
  'Open',
  'In Progress',
  'Resolved',
  'Closed',
];

const CATEGORIES = [
  'Network',
  'Database',
  'Security',
  'Application',
  'Infrastructure',
  'Other',
];

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [priority, setPriority] = useState('All');
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Delay search requests while the user is typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  // Retrieve incidents using active filters
  const fetchIncidents = useCallback(async (signal) => {
    setLoading(true);
    setError('');

    try {
      const params = {};

      if (debouncedSearch) {
        params.search = debouncedSearch;
      }

      if (priority !== 'All') {
        params.priority = priority;
      }

      if (status !== 'All') {
        params.status = status;
      }

      if (category !== 'All') {
        params.category = category;
      }

      const response = await incidentService.getAll(params);

      if (!signal?.aborted) {
        setIncidents(response.data.data || []);
      }
    } catch (err) {
      if (!signal?.aborted) {
        const message = getErrorMessage(err);

        setError(message);
        toast.error(message);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [debouncedSearch, priority, status, category]);

  useEffect(() => {
    const controller = new AbortController();

    fetchIncidents(controller.signal);

    return () => controller.abort();
  }, [fetchIncidents]);

  const clearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setPriority('All');
    setStatus('All');
    setCategory('All');
  };

  const hasFilters =
    search !== '' ||
    priority !== 'All' ||
    status !== 'All' ||
    category !== 'All';

  // Delete selected incident
  const handleDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);

    try {
      await incidentService.delete(deleteTarget._id);

      toast.success('Incident deleted successfully.');

      setDeleteTarget(null);

      await fetchIncidents();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="incidents-page">

      {/* Page heading */}
      <section className="page-heading">

        <div>
          <h2>Incident Management</h2>

          <p>
            Monitor, investigate, and manage your cloud
            incidents from a single workspace.
          </p>
        </div>

        <Link
          to="/incidents/new"
          className="primary-button"
        >
          <Plus size={20} />
          New Incident
        </Link>

      </section>

      {/* Search and filters */}
      <section className="filter-card">

        <div className="filter-heading">
          <Filter size={19} />
          <h3>Search & Filters</h3>
        </div>

        <div className="filter-grid">

          <div className="search-wrapper">

            <Search size={20} />

            <input
              type="search"
              placeholder="Search incidents..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              aria-label="Search incidents"
              maxLength={100}
            />

          </div>

          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value)
            }
            aria-label="Filter by priority"
          >
            <option value="All">All Priorities</option>

            {PRIORITIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value)
            }
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>

            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>

            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

        <div className="filter-actions">

          <span>
            {loading
              ? 'Loading incidents...'
              : `${incidents.length} incident(s) found`}
          </span>

          <div className="filter-action-buttons">

            {hasFilters && (
              <button
                className="secondary-button"
                onClick={clearFilters}
              >
                <X size={17} />
                Clear Filters
              </button>
            )}

            <button
              className="secondary-button"
              onClick={() => fetchIncidents()}
              disabled={loading}
            >
              <RefreshCw
                size={17}
                className={loading ? 'spinner' : ''}
              />
              Refresh
            </button>

          </div>

        </div>

      </section>

      {/* Incident table */}
      <section className="incident-list-card">

        <div className="section-heading">

          <div>
            <h3>All Incidents</h3>
            <p>Manage your recorded cloud incidents</p>
          </div>

        </div>

        {loading ? (

          <div className="page-loading">

            <LoaderCircle
              size={36}
              className="spinner"
            />

            <h3>Loading incidents...</h3>

          </div>

        ) : error ? (

          <div className="page-error">

            <AlertTriangle size={40} />

            <h3>Unable to load incidents</h3>

            <p>{error}</p>

            <button
              className="primary-button"
              onClick={() => fetchIncidents()}
            >
              <RefreshCw size={18} />
              Try Again
            </button>

          </div>

        ) : incidents.length === 0 ? (

          <div className="empty-state">

            <Inbox size={48} />

            <h3>
              {hasFilters
                ? 'No matching incidents'
                : 'No incidents yet'}
            </h3>

            <p>
              {hasFilters
                ? 'Try adjusting your search or filters.'
                : 'Create your first incident to get started.'}
            </p>

            {hasFilters ? (

              <button
                className="secondary-button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>

            ) : (

              <Link
                to="/incidents/new"
                className="primary-button"
              >
                <Plus size={18} />
                Create Incident
              </Link>

            )}

          </div>

        ) : (

          <div className="table-wrapper">

            <table className="incident-table">

              <thead>
                <tr>
                  <th>Incident</th>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {incidents.map((incident) => (

                  <tr key={incident._id}>

                    <td>

                      <Link
                        to={`/incidents/${incident._id}`}
                        className="incident-title-link"
                      >
                        {incident.title}
                      </Link>

                      <small className="table-subtitle">
                        INC-
                        {incident._id.slice(-6).toUpperCase()}
                      </small>

                    </td>

                    <td>{incident.service}</td>

                    <td>{incident.category}</td>

                    <td>

                      <span
                        className={`priority-badge priority-${incident.priority.toLowerCase()}`}
                      >
                        {incident.priority}
                      </span>

                    </td>

                    <td>

                      <span
                        className={`status-badge status-${incident.status
                          .toLowerCase()
                          .replace(/\s+/g, '-')}`}
                      >
                        {incident.status}
                      </span>

                    </td>

                    <td>
                      {formatDate(incident.createdAt)}
                    </td>

                    <td>

                      <div className="table-actions">

                        <Link
                          to={`/incidents/${incident._id}`}
                          className="icon-button view-button"
                          title="View incident"
                          aria-label="View incident"
                        >
                          <Eye size={18} />
                        </Link>

                        <Link
                          to={`/incidents/${incident._id}/edit`}
                          className="icon-button edit-button"
                          title="Edit incident"
                          aria-label="Edit incident"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          className="icon-button delete-button"
                          title="Delete incident"
                          aria-label="Delete incident"
                          onClick={() =>
                            setDeleteTarget(incident)
                          }
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {/* Delete confirmation modal */}
      {deleteTarget && (

        <div className="modal-overlay">

          <div
            className="confirmation-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            aria-describedby="delete-description"
          >

            <div className="modal-danger-icon">
              <Trash2 size={28} />
            </div>

            <h3 id="delete-title">Delete Incident?</h3>

            <p id="delete-description">
              Are you sure you want to delete
              {' '}<strong>{deleteTarget.title}</strong>?
              This action cannot be undone.
            </p>

            <div className="modal-actions">

              <button
                className="secondary-button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                autoFocus
              >
                Cancel
              </button>

              <button
                className="danger-button"
                onClick={handleDelete}
                disabled={deleting}
              >

                {deleting ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="spinner"
                    />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={18} />
                    Delete Incident
                  </>
                )}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}