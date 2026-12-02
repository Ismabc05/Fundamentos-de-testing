const request = require('supertest');
const { MongoClient } = require('mongodb');
const createApp = require('../src/app');
const { config } = require('../src/config');

const DB_NAME = config.dbName;
const MONGO_URI = config.dbUrl;

describe('Test for books', () => {
  let app = null;
  let server = null;
  let database = null;
  let db = null;

  beforeAll(async () => {
    app = createApp();
    server = app.listen(0);

    database = new MongoClient(MONGO_URI);
    await database.connect();

    db = database.db(DB_NAME);
  });

  afterAll(async () => {
    try {
      if (db) {
        await db.dropDatabase();
      }
    } finally {
      if (server) {
        await new Promise((resolve, reject) => {
          server.close((err) => {
            if (err) reject(err);
            else resolve();
          });
        });
      }

      if (database) {
        await database.close();
      }
    }
  });

  test('test for get /api/v1/books', async () => {
    const seed = await db.collection('books').insertMany([
      {
        name: 'Book 1',
        year: 2020,
        author: 'Author 1',
      },
      {
        name: 'Book 2',
        year: 2021,
        author: 'Author 2',
      },
    ]);

    const response = await request(app)
      .get('/api/v1/books')
      .expect(200);

    console.log(response.body);

    expect(response.body.length).toBe(seed.insertedCount);
  });
});
