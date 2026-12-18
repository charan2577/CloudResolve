import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Activity,
  AlertTriangle,
  Clock3,
  CheckCircle2,
  Siren,
  TrendingUp,
  Plus,
  RefreshCw,
  ArrowUpRight,
  LoaderCircle,
  Inbox,
} from 'lucide-react';

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import {
  incidentService,
  getErrorMessage,
} from '../services/api';

const PRIORITY_COLORS = {
  Low: '#22c55e',
  Medium: '#3b82f6',
  High: '#f59e0b',
  Critical: '#ef4444',
};

const CATEGORY_COLORS = [
  '#6366f1',
  '#0ea5e9',
  '#14b8a6',
  '#f59e0b',
  '#8b5cf6',
  '#64748b',
];

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  description,
}) {
  return (
    <div className="stat-card">

      <div className="stat-card-top">

        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={23} />
        </div>

      </div>

      <h2>{value}</h2>

      <p>{description}</p>

    </div>
  );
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

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await incidentService.getStats();

      setStats(response.data.data);
    } catch (err) {
      const message = getErrorMessage(err);

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="page-loading">

        <LoaderCircle
          size={36}
          className="spinner"
        />

        <h3>Loading dashboard...</h3>

        <p>Retrieving your incident analytics.</p>

      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="page-error">

        <AlertTriangle size={40} />

        <h3>Unable to load dashboard</h3>

        <p>{error || 'Dashboard data is unavailable.'}</p>

        <button
          className="primary-button"
          onClick={fetchStats}
        >
          <RefreshCw size={18} />
          Try Again
        </button>

      </div>
    );
  }

  const priorityData = Object.entries(
    stats.byPriority || {}
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const categoryData = Object.entries(
    stats.byCategory || {}
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const hasIncidents = stats.total > 0;

  return (
    <div className="dashboard-page">

      {/* Welcome section */}
      <section className="welcome-banner">

        <div>

          <div className="welcome-label">
            <Activity size={16} />
            CLOUD OPERATIONS OVERVIEW
          </div>

          <h2>
            Welcome, {user?.name?.split(' ')[0] || 'User'}!
          </h2>

          <p>
            Monitor your cloud incidents, track resolution
            progress, and maintain operational visibility.
          </p>

        </div>

        <div className="welcome-actions">

          <button
            className="secondary-button"
            onClick={fetchStats}
          >
            <RefreshCw size={18} />
            Refresh
          </button>

          <Link
            to="/incidents/new"
            className="primary-button"
          >
            <Plus size={20} />
            New Incident
          </Link>

        </div>

      </section>

      {/* Statistics cards */}
      <section className="stats-grid">

        <StatCard
          title="Total Incidents"
          value={stats.total}
          icon={Activity}
          color="blue"
          description="All recorded incidents"
        />

        <StatCard
          title="Open Incidents"
          value={stats.open}
          icon={AlertTriangle}
          color="orange"
          description="Awaiting investigation"
        />

        <StatCard
          title="In Progress"
          value={stats.inProgress}
          icon={Clock3}
          color="purple"
          description="Currently being investigated"
        />

        <StatCard
          title="Resolved"
          value={stats.resolved}
          icon={CheckCircle2}
          color="green"
          description="Successfully resolved incidents"
        />

        <StatCard
          title="Critical Incidents"
          value={stats.critical}
          icon={Siren}
          color="red"
          description="All critical-priority incidents"
        />

        <StatCard
          title="Resolution Rate"
          value={`${stats.resolutionRate}%`}
          icon={TrendingUp}
          color="teal"
          description="Resolved and closed incidents"
        />

      </section>

      {/* Charts */}
      <section className="charts-grid">

        {/* Priority distribution */}
        <div className="chart-card">

          <div className="section-heading">

            <div>
              <h3>Priority Distribution</h3>
              <p>Incidents grouped by severity</p>
            </div>

          </div>

          {hasIncidents ? (

            <>

              <div className="chart-container">

                <ResponsiveContainer
                  width="100%"
                  height={260}
                >

                  <PieChart>

                    <Pie
                      data={priorityData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                    >

                      {priorityData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={PRIORITY_COLORS[entry.name]}
                        />
                      ))}

                    </Pie>

                    <Tooltip />

                  </PieChart>

                </ResponsiveContainer>

              </div>

              <div className="chart-legend">

                {priorityData.map((item) => (

                  <div
                    key={item.name}
                    className="legend-item"
                  >

                    <span
                      className="legend-dot"
                      style={{
                        backgroundColor:
                          PRIORITY_COLORS[item.name],
                      }}
                    />

                    <span>{item.name}</span>

                    <strong>{item.value}</strong>

                  </div>

                ))}

              </div>

            </>

          ) : (

            <div className="chart-empty">

              <Inbox size={40} />

              <p>No incident data available.</p>

            </div>

          )}

        </div>

        {/* Category distribution */}
        <div className="chart-card">

          <div className="section-heading">

            <div>
              <h3>Incidents by Category</h3>
              <p>Distribution across cloud services</p>
            </div>

          </div>

          {hasIncidents ? (

            <div className="chart-container">

              <ResponsiveContainer
                width="100%"
                height={310}
              >

                <BarChart
                  data={categoryData}
                  layout="vertical"
                  margin={{
                    top: 10,
                    right: 20,
                    left: 15,
                    bottom: 10,
                  }}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    allowDecimals={false}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={100}
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    name="Incidents"
                    radius={[0, 6, 6, 0]}
                    barSize={22}
                  >

                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={
                          CATEGORY_COLORS[
                            index % CATEGORY_COLORS.length
                          ]
                        }
                      />
                    ))}

                  </Bar>

                </BarChart>

              </ResponsiveContainer>

            </div>

          ) : (

            <div className="chart-empty">

              <Inbox size={40} />

              <p>No category data available.</p>

            </div>

          )}

        </div>

      </section>

      {/* Resolution performance */}
      <section className="resolution-card">

        <div className="section-heading">

          <div>
            <h3>Resolution Performance</h3>
            <p>Overall incident resolution progress</p>
          </div>

          <strong className="resolution-percentage">
            {stats.resolutionRate}%
          </strong>

        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-label="Incident resolution rate"
          aria-valuenow={stats.resolutionRate}
          aria-valuemin={0}
          aria-valuemax={100}
        >

          <div
            className="progress-fill"
            style={{
              width: `${stats.resolutionRate}%`,
            }}
          />

        </div>

        <div className="resolution-summary">

          <span>
            {stats.resolved + stats.closed} of {stats.total}
            {' '}incidents resolved or closed
          </span>

          <span>
            {stats.closed} closed
          </span>

        </div>

      </section>

      {/* Recent incidents */}
      <section className="recent-incidents-card">

        <div className="section-heading">

          <div>
            <h3>Recent Incidents</h3>
            <p>Your latest recorded cloud incidents</p>
          </div>

          <Link
            to="/incidents"
            className="text-link"
          >
            View All
            <ArrowUpRight size={17} />
          </Link>

        </div>

        {stats.recentIncidents?.length > 0 ? (

          <div className="table-wrapper">

            <table className="incident-table">

              <thead>
                <tr>
                  <th>Incident</th>
                  <th>Service</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {stats.recentIncidents.map((incident) => (

                  <tr key={incident._id}>

                    <td>

                      <strong>{incident.title}</strong>

                      <small className="table-subtitle">
                        {incident.category}
                      </small>

                    </td>

                    <td>{incident.service}</td>

                    <td>
                      <PriorityBadge
                        priority={incident.priority}
                      />
                    </td>

                    <td>
                      <StatusBadge
                        status={incident.status}
                      />
                    </td>

                    <td>
                      {new Date(
                        incident.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td>

                      <Link
                        to={`/incidents/${incident._id}`}
                        className="text-link"
                      >
                        View
                        <ArrowUpRight size={15} />
                      </Link>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="empty-state">

            <Inbox size={48} />

            <h3>No incidents yet</h3>

            <p>
              Create your first cloud incident to start
              tracking operational performance.
            </p>

            <Link
              to="/incidents/new"
              className="primary-button"
            >
              <Plus size={18} />
              Create First Incident
            </Link>

          </div>

        )}

      </section>

    </div>
  );
}