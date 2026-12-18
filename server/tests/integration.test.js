const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const { randomUUID } = require('node:crypto');

const app = require('../src/app');
const User = require('../src/models/User');
const Incident = require('../src/models/Incident');

const runId = randomUUID();

const accountA = {
  name: 'Integration Test A',
  email: `test-a-${runId}@example.com`,
  password: 'Integration@12345',
};

const accountB = {
  name: 'Integration Test B',
  email: `test-b-${runId}@example.com`,
  password: 'Integration@12345',
};

let tokenA;
let tokenB;
let incidentId;

// ========================================
// Database Setup
// ========================================

before(async () => {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });
});

// ========================================
// Safe Test Data Cleanup
// ========================================

after(async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      const users = await User.find({
        email: {
          $in: [accountA.email, accountB.email],
        },
      }).select('_id');

      const userIds = users.map((user) => user._id);

      await Incident.deleteMany({
        createdBy: { $in: userIds },
      });

      await User.deleteMany({
        _id: { $in: userIds },
      });
    }
  } finally {
    await mongoose.disconnect();
  }
});

// ========================================
// Integration Test Workflow
// ========================================

test('CloudResolve database integration workflow', async (t) => {

  await t.test('Register first test user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send(accountA);

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.data.email, accountA.email);
    assert.equal(response.body.data.password, undefined);
  });

  await t.test('Reject duplicate registration', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send(accountA);

    assert.equal(response.status, 409);
  });

  await t.test('Login with valid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: accountA.email,
        password: accountA.password,
      });

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.ok(response.body.token);

    tokenA = response.body.token;
  });

  await t.test('Reject incorrect password', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: accountA.email,
        password: 'Incorrect@12345',
      });

    assert.equal(response.status, 401);
  });

  await t.test('Register second test user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send(accountB);

    assert.equal(response.status, 201);
  });

  await t.test('Login second test user', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: accountB.email,
        password: accountB.password,
      });

    assert.equal(response.status, 200);
    assert.ok(response.body.token);

    tokenB = response.body.token;
  });

  await t.test('Create a valid incident', async () => {
    const response = await request(app)
      .post('/api/incidents')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        title: 'Integration Database Failure',
        description: 'Automated integration test incident.',
        service: 'MongoDB Atlas',
        category: 'Database',
        priority: 'Critical',
        status: 'Open',
      });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.data.status, 'Open');
    assert.equal(response.body.data.statusHistory.length, 1);

    incidentId = response.body.data._id;
  });

  await t.test('Reject invalid incident data', async () => {
    const response = await request(app)
      .post('/api/incidents')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({});

    assert.equal(response.status, 400);
  });

  await t.test('Retrieve user incident list', async () => {
    const response = await request(app)
      .get('/api/incidents')
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.count, 1);
    assert.equal(response.body.data[0]._id, incidentId);
  });

  await t.test('Retrieve individual incident', async () => {
    const response = await request(app)
      .get(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data._id, incidentId);
  });

  await t.test('Search incidents by keyword', async () => {
    const response = await request(app)
      .get('/api/incidents')
      .query({ search: 'Database' })
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.count, 1);
  });

  await t.test('Filter incidents by priority', async () => {
    const response = await request(app)
      .get('/api/incidents')
      .query({ priority: 'Critical' })
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.count, 1);
  });

  await t.test('Update incident to In Progress', async () => {
    const response = await request(app)
      .put(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        status: 'In Progress',
      });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.status, 'In Progress');
    assert.equal(response.body.data.statusHistory.length, 2);
  });

  await t.test('Resolve incident and record history', async () => {
    const response = await request(app)
      .put(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        status: 'Resolved',
        resolutionNotes: 'Database connectivity restored.',
      });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.status, 'Resolved');
    assert.equal(response.body.data.statusHistory.length, 3);
    assert.ok(response.body.data.resolvedAt);

    assert.equal(
      response.body.data.resolutionNotes,
      'Database connectivity restored.'
    );
  });

  await t.test('Verify dashboard statistics', async () => {
    const response = await request(app)
      .get('/api/incidents/stats')
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);

    const stats = response.body.data;

    assert.equal(stats.total, 1);
    assert.equal(stats.open, 0);
    assert.equal(stats.inProgress, 0);
    assert.equal(stats.resolved, 1);
    assert.equal(stats.critical, 1);
    assert.equal(stats.resolutionRate, 100);
  });

  // ========================================
  // Cross-User Security Tests
  // ========================================

  await t.test('Second user cannot list first user incidents', async () => {
    const response = await request(app)
      .get('/api/incidents')
      .set('Authorization', `Bearer ${tokenB}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.count, 0);
  });

  await t.test('Second user cannot view first user incident', async () => {
    const response = await request(app)
      .get(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenB}`);

    assert.equal(response.status, 404);
  });

  await t.test('Second user cannot update first user incident', async () => {
    const response = await request(app)
      .put(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenB}`)
      .send({
        status: 'Closed',
      });

    assert.equal(response.status, 404);
  });

  await t.test('Second user cannot delete first user incident', async () => {
    const response = await request(app)
      .delete(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenB}`);

    assert.equal(response.status, 404);
  });

  await t.test('Second user dashboard contains no first user data', async () => {
    const response = await request(app)
      .get('/api/incidents/stats')
      .set('Authorization', `Bearer ${tokenB}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.total, 0);
  });

  // ========================================
  // Deletion Tests
  // ========================================

  await t.test('Owner can delete incident', async () => {
    const response = await request(app)
      .delete(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
  });

  await t.test('Deleted incident is no longer available', async () => {
    const response = await request(app)
      .get(`/api/incidents/${incidentId}`)
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 404);
  });

  await t.test('Dashboard updates after deletion', async () => {
    const response = await request(app)
      .get('/api/incidents/stats')
      .set('Authorization', `Bearer ${tokenA}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.total, 0);
  });

});