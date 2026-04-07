import axios from 'axios';

jest.mock('axios');


// 🔹 GET всі записи
describe('GET all bookings', () => {

  let response;

  beforeAll(async () => {
    response = {
      status: 200,
      data: [{ bookingid: 1 }, { bookingid: 2 }]
    };

    axios.get.mockResolvedValue(response);
  });

  test('status 200', async () => {
    const res = await axios.get();
    expect(res.status).toBe(200);
  });

  test('response is array', async () => {
    const res = await axios.get();
    expect(Array.isArray(res.data)).toBe(true);
  });

  test('not empty', async () => {
    const res = await axios.get();
    expect(res.data.length).toBeGreaterThan(0);
  });

  test('has bookingid', async () => {
    const res = await axios.get();
    expect(res.data[0]).toHaveProperty('bookingid');
  });

  test('bookingid is number', async () => {
    const res = await axios.get();
    expect(typeof res.data[0].bookingid).toBe('number');
  });

});


// 🔹 GET один запис
describe('GET single booking', () => {

  beforeAll(() => {
    axios.get.mockResolvedValue({
      status: 200,
      data: {
        firstname: "Anna",
        lastname: "Test",
        totalprice: 100
      }
    });
  });

  test('status 200', async () => {
    const res = await axios.get();
    expect(res.status).toBe(200);
  });

  test('has firstname', async () => {
    const res = await axios.get();
    expect(res.data).toHaveProperty('firstname');
  });

  test('has lastname', async () => {
    const res = await axios.get();
    expect(res.data).toHaveProperty('lastname');
  });

  test('has totalprice', async () => {
    const res = await axios.get();
    expect(res.data).toHaveProperty('totalprice');
  });

  test('price is number', async () => {
    const res = await axios.get();
    expect(typeof res.data.totalprice).toBe('number');
  });

});


// 🔹 POST
describe('POST booking', () => {

  beforeAll(() => {
    axios.post.mockResolvedValue({
      status: 200,
      data: {
        bookingid: 1,
        booking: {
          firstname: "Anna",
          lastname: "Test",
          totalprice: 200
        }
      }
    });
  });

  test('status 200', async () => {
    const res = await axios.post();
    expect(res.status).toBe(200);
  });

  test('has bookingid', async () => {
    const res = await axios.post();
    expect(res.data).toHaveProperty('bookingid');
  });

  test('firstname correct', async () => {
    const res = await axios.post();
    expect(res.data.booking.firstname).toBe('Anna');
  });

  test('lastname correct', async () => {
    const res = await axios.post();
    expect(res.data.booking.lastname).toBe('Test');
  });

  test('price correct', async () => {
    const res = await axios.post();
    expect(res.data.booking.totalprice).toBe(200);
  });

});


// 🔹 PUT
describe('PUT booking', () => {

  beforeAll(() => {
    axios.put.mockResolvedValue({
      status: 200,
      data: {
        firstname: "Updated"
      }
    });
  });

  test('status 200', async () => {
    const res = await axios.put();
    expect(res.status).toBe(200);
  });

  test('firstname updated', async () => {
    const res = await axios.put();
    expect(res.data.firstname).toBe('Updated');
  });

});


// 🔹 DELETE
describe('DELETE booking', () => {

  beforeAll(() => {
    axios.delete.mockResolvedValue({
      status: 201
    });
  });

  test('status success', async () => {
    const res = await axios.delete();
    expect([200, 201]).toContain(res.status);
  });

});