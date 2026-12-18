import { useEffect, useState } from 'react';
import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

import {
  ArrowLeft,
  Save,
  PlusCircle,
  LoaderCircle,
  AlertTriangle,
  FileText,
  Server,
  ShieldAlert,
  Info,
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

const INITIAL_FORM = {
  title: '',
  description: '',
  service: '',
  priority: 'Medium',
  status: 'Open',
  category: 'Other',
  resolutionNotes: '',
};

export default function IncidentForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Load existing incident when editing
  useEffect(() => {
    let active = true;

    if (!id) {
      setForm({ ...INITIAL_FORM });
      setLoading(false);
      setError('');
      return;
    }

    const fetchIncident = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await incidentService.getById(id);
        const incident = response.data.data;

        if (active) {
          setForm({
            title: incident.title || '',
            description: incident.description || '',
            service: incident.service || '',
            priority: incident.priority || 'Medium',
            status: incident.status || 'Open',
            category: incident.category || 'Other',
            resolutionNotes: incident.resolutionNotes || '',
          });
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

  // Handle form changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Validate incident data
  const validateForm = () => {
    if (form.title.trim().length < 3) {
      return 'Incident title must contain at least 3 characters.';
    }

    if (form.title.trim().length > 150) {
      return 'Incident title must not exceed 150 characters.';
    }

    if (!form.description.trim()) {
      return 'Please enter an incident description.';
    }

    if (form.description.length > 2000) {
      return 'Description must not exceed 2000 characters.';
    }

    if (!form.service.trim()) {
      return 'Please enter the affected service.';
    }

    if (form.service.length > 100) {
      return 'Service name must not exceed 100 characters.';
    }

    if (!PRIORITIES.includes(form.priority)) {
      return 'Please select a valid priority.';
    }

    if (!STATUSES.includes(form.status)) {
      return 'Please select a valid status.';
    }

    if (!CATEGORIES.includes(form.category)) {
      return 'Please select a valid category.';
    }

    if (form.resolutionNotes.length > 2000) {
      return 'Resolution notes must not exceed 2000 characters.';
    }

    return null;
  };

  // Create or update incident
  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      toast.error(validationError);
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        service: form.service.trim(),
        resolutionNotes: form.resolutionNotes.trim(),
      };

      let response;

      if (isEditing) {
        response = await incidentService.update(id, payload);

        toast.success('Incident updated successfully.');
      } else {
        response = await incidentService.create(payload);

        toast.success('Incident created successfully.');
      }

      navigate(
        `/incidents/${response.data.data._id}`,
        { replace: true }
      );
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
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

        <h3>Loading incident...</h3>

        <p>Retrieving incident information.</p>

      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="page-error">

        <AlertTriangle size={40} />

        <h3>Unable to load incident</h3>

        <p>{error}</p>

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

  return (
    <div className="incident-form-page">

      {/* Back navigation */}
      <Link
        to={isEditing ? `/incidents/${id}` : '/incidents'}
        className="back-link"
      >
        <ArrowLeft size={19} />
        Back to {isEditing ? 'Incident Details' : 'Incidents'}
      </Link>

      {/* Page heading */}
      <section className="page-heading">

        <div>

          <h2>
            {isEditing
              ? 'Edit Incident'
              : 'Create New Incident'}
          </h2>

          <p>
            {isEditing
              ? 'Update incident information and resolution progress.'
              : 'Record a cloud incident and begin tracking its lifecycle.'}
          </p>

        </div>

      </section>

      <form
        className="incident-form"
        onSubmit={handleSubmit}
      >

        {/* Basic information */}
        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <FileText size={23} />
            </div>

            <div>
              <h3>Incident Information</h3>
              <p>Provide the basic details of the incident.</p>
            </div>

          </div>

          <div className="form-group">

            <label htmlFor="title">
              Incident Title <span className="required">*</span>
            </label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Production database connection failure"
              value={form.title}
              onChange={handleChange}
              minLength={3}
              maxLength={150}
              required
              disabled={submitting}
            />

            <small className="form-hint">
              {form.title.length}/150 characters
            </small>

          </div>

          <div className="form-group">

            <label htmlFor="description">
              Description <span className="required">*</span>
            </label>

            <textarea
              id="description"
              name="description"
              placeholder="Describe the incident, its impact, and any observed symptoms..."
              value={form.description}
              onChange={handleChange}
              rows={5}
              maxLength={2000}
              required
              disabled={submitting}
            />

            <small className="form-hint">
              {form.description.length}/2000 characters
            </small>

          </div>

        </section>

        {/* Service information */}
        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <Server size={23} />
            </div>

            <div>
              <h3>Service & Classification</h3>
              <p>Identify the affected service and incident category.</p>
            </div>

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label htmlFor="service">
                Affected Service <span className="required">*</span>
              </label>

              <input
                id="service"
                name="service"
                type="text"
                placeholder="e.g. AWS EC2, MongoDB Atlas"
                value={form.service}
                onChange={handleChange}
                maxLength={100}
                required
                disabled={submitting}
              />

            </div>

            <div className="form-group">

              <label htmlFor="category">Category</label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                disabled={submitting}
              >

                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}

              </select>

            </div>

          </div>

        </section>

        {/* Priority and status */}
        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <ShieldAlert size={23} />
            </div>

            <div>
              <h3>Priority & Status</h3>
              <p>Define incident severity and current progress.</p>
            </div>

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label htmlFor="priority">Priority</label>

              <select
                id="priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                disabled={submitting}
              >

                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}

              </select>

            </div>

            <div className="form-group">

              <label htmlFor="status">Status</label>

              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
                disabled={submitting}
              >

                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}

              </select>

            </div>

          </div>

          <div className="form-info-box">

            <Info size={19} />

            <p>
              Status changes are automatically recorded
              in the incident history. Resolved and closed
              incidents contribute to the resolution rate.
            </p>

          </div>

        </section>

        {/* Resolution notes */}
        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <FileText size={23} />
            </div>

            <div>
              <h3>Resolution Notes</h3>
              <p>Document investigation findings and actions taken.</p>
            </div>

          </div>

          <div className="form-group">

            <label htmlFor="resolutionNotes">
              Notes (Optional)
            </label>

            <textarea
              id="resolutionNotes"
              name="resolutionNotes"
              placeholder="Describe troubleshooting steps, root causes, or resolution details..."
              value={form.resolutionNotes}
              onChange={handleChange}
              rows={5}
              maxLength={2000}
              disabled={submitting}
            />

            <small className="form-hint">
              {form.resolutionNotes.length}/2000 characters
            </small>

          </div>

        </section>

        {/* Form actions */}
        <div className="form-actions">

          <button
            type="button"
            className="secondary-button"
            onClick={() =>
              navigate(
                isEditing ? `/incidents/${id}` : '/incidents'
              )
            }
            disabled={submitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >

            {submitting ? (

              <>
                <LoaderCircle
                  size={19}
                  className="spinner"
                />

                {isEditing ? 'Saving...' : 'Creating...'}
              </>

            ) : isEditing ? (

              <>
                <Save size={19} />
                Save Changes
              </>

            ) : (

              <>
                <PlusCircle size={19} />
                Create Incident
              </>

            )}

          </button>

        </div>

      </form>

    </div>
  );
}