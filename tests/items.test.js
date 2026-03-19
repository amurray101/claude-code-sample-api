const request = require('supertest');
const app = require('../src/index');

describe('GET /api/items', () => {
  it('should return a list of items', async () => {
    const res = await request(app).get('/api/items');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(2);
  });
});

describe('POST /api/items', () => {
  it('should create a new item', async () => {
    const res = await request(app)
      .post('/api/items')
      .send({ name: 'New Item' });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('New Item');
    expect(res.body.id).toBeDefined();
  });

  it('should return 400 if name is missing', async () => {
    const res = await request(app)
      .post('/api/items')
      .send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Name is required');
  });
});
