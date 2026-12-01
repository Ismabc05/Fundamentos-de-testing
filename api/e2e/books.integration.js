const mockGetAll = jest.fn();

const request = require('supertest');
const { generateManyBooks } = require('../src/fakes/book.fake');
const createApp = require('../src/app');

// Cuando se llama a mongoLib, se va a llamar al mock MongoLinStub.
jest.mock('../src/lib/mongo.lib', () => jest.fn().mockImplementation(() => ({
  getAll: mockGetAll,
  create: () => {},
})));

describe('Test for books', () => {
  let app = null;
  let server = null;
  beforeAll(() => {
    app = createApp();
    server = app.listen(3000);
  });

  afterAll(async () => {
    await server.close();
  });

  test('test for get /api/v1/books', async () => () => {
    const fakeBooks = generateManyBooks(2);
    mockGetAll.mockResolvedValue(fakeBooks);
    request(app)
      .get('/api/v1/books')
      .expect(200)
      .then((body) => {
        console.log(body);
        expect(body.length).toBeEqual(2);
      });
  });
});
