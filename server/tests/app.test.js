const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../src/app');

// ========================================
// Health API Tests
// ========================================

test('Health API returns HTTP 200', async () => {
  const response = await request(app)
    .get('/api/health');

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
});

test('Health API returns correct application name', async () => {
  const response = await request(app)
    .get('/api/health');

  assert.equal(
    response.body.data.application,
    'CloudResolve'
  );
});

test('Health API returns online server status', async () => {
  const response = await request(app)
    .get('/api/health');

  assert.equal(
    response.body.data.serverStatus,
    'online'
  );
});

test('Health API returns a valid timestamp', async () => {
  const response = await request(app)
    .get('/api/health');

  assert.ok(
    !Number.isNaN(
      Date.parse(response.body.data.timestamp)
    )
  );
});

// ========================================
// Registration Validation Tests
// ========================================

test('Registration rejects empty input', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

test('Registration rejects invalid email', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Automated Test',
      email: 'invalid-email',
      password: 'TestPassword123',
    });

  assert.equal(response.status, 400);
});

test('Registration rejects short password', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Automated Test',
      email: 'automation@example.com',
      password: '123',
    });

  assert.equal(response.status, 400);
});

test('Registration rejects invalid name type', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({
      name: 12345,
      email: 'automation@example.com',
      password: 'TestPassword123',
    });

  assert.equal(response.status, 400);
});

// ========================================
// Login Validation Tests
// ========================================

test('Login rejects empty credentials', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

test('Login rejects invalid email format', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'invalid-email',
      password: 'TestPassword123',
    });

  assert.equal(response.status, 400);
});

// ========================================
// Protected Route Tests
// ========================================

test('Incident listing requires authentication', async () => {
  const response = await request(app)
    .get('/api/incidents');

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test('Incident creation requires authentication', async () => {
  const response = await request(app)
    .post('/api/incidents')
    .send({
      title: 'Unauthorized incident',
      description: 'Security test',
      service: 'Test Service',
    });

  assert.equal(response.status, 401);
});

test('Incident retrieval requires authentication', async () => {
  const response = await request(app)
    .get('/api/incidents/507f1f77bcf86cd799439011');

  assert.equal(response.status, 401);
});

test('Incident update requires authentication', async () => {
  const response = await request(app)
    .put('/api/incidents/507f1f77bcf86cd799439011')
    .send({
      status: 'Resolved',
    });

  assert.equal(response.status, 401);
});

test('Incident deletion requires authentication', async () => {
  const response = await request(app)
    .delete('/api/incidents/507f1f77bcf86cd799439011');

  assert.equal(response.status, 401);
});

test('Dashboard statistics require authentication', async () => {
  const response = await request(app)
    .get('/api/incidents/stats');

  assert.equal(response.status, 401);
});

test('Protected routes reject invalid JWT tokens', async () => {
  const response = await request(app)
    .get('/api/incidents')
    .set('Authorization', 'Bearer invalid-token');

  assert.equal(response.status, 401);
});

test('Protected routes reject malformed authorization headers', async () => {
  const response = await request(app)
    .get('/api/incidents')
    .set('Authorization', 'Basic invalid-token');

  assert.equal(response.status, 401);
});

// ========================================
// Error Handling Tests
// ========================================

test('Unknown API routes return HTTP 404', async () => {
  const response = await request(app)
    .get('/api/nonexistent');

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
});

test('Malformed JSON returns HTTP 400', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .set('Content-Type', 'application/json')
    .send('{"name":');

  assert.equal(response.status, 400);
});

// ========================================
// Security Header Tests
// ========================================

test('Helmet prevents MIME type sniffing', async () => {
  const response = await request(app)
    .get('/api/health');

  assert.equal(
    response.headers['x-content-type-options'],
    'nosniff'
  );
});

test('Express technology header is hidden', async () => {
  const response = await request(app)
    .get('/api/health');

  assert.equal(
    response.headers['x-powered-by'],
    undefined
  );
});