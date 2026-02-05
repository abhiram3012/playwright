import { request } from "@playwright/test";

async function loginAndUpdateBooking() {
  const apiContext = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com/",
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    }
  });

  const loginResponse = await apiContext.post('/auth', {
    data: {
      "username": "admin",
      "password": "password123"
    }
  });

  console.log('Login status:', loginResponse.status());
  const loginResponseData = await loginResponse.json();
  
  if (loginResponse.status() !== 200) {
    console.error('Login failed:', loginResponseData);
    return;
  }

  const token = loginResponseData.token;
  console.log('Received token:', token);

  const postResponse = await apiContext.post('/booking', {
    data: {
      firstname: 'John',
      lastname: 'Doe',
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-02-01',
        checkout: '2026-02-05'
      }
    }
  });

  console.log('Create booking status:', postResponse.status());
  const postResponseBody = await postResponse.json();
  console.log('Booking response body:', postResponseBody);

  const bookingId = postResponseBody.bookingid;
  const putResponse = await apiContext.put(`/booking/${bookingId}`, {
    headers: {
      'Cookie': `token=${token}`
    },
    data: {
      firstname: 'Johnnny',
      lastname: 'Doeooo',
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-02-01',
        checkout: '2026-02-05'
      }
    }
  });

  console.log('Update booking status:', putResponse.status());
  const putResponseData = await putResponse.json();
  console.log('Updated booking response:', putResponseData);
}

loginAndUpdateBooking();
