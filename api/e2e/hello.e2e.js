const request = require('supertest');
const createApp = require('../src/app');

describe('Test for hello endpoint', () => {
  let app = null;
  let server = null;
  beforeAll(() => {
    app = createApp();
    server = app.listen(0);
  });

  afterAll(async () => {
    await server.close();
  });

  test('should return a hello message', async () => request(app)
    .get('/')
    .expect(200)
    .then((response) => {
      expect(response.text).toEqual('Hello World!');
    }));
});
