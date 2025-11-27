import { GOOGLE_API_URL, GOOGLE_API_KEY } from '../../constants';

export const geocode = async ({
  latitude, longitude
} : {
  latitude: number, longitude: number
}) => {
  const headers = {
    'Content-Type': 'application/json;charset=utf-8',
    'X-Requested-With': 'XMLHttpRequest',
  };
  const url = `${GOOGLE_API_URL}geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`;
  const response = await fetch(url, {
    method: 'GET',
    headers,
  });

  const json = await response.json();

  return json;
};

export const geocodeAddress = async ({
  address
} : {
  address: string
}) => {
  const headers = {
    'Content-Type': 'application/json;charset=utf-8',
    'X-Requested-With': 'XMLHttpRequest',
  };
  const url = `${GOOGLE_API_URL}geocode/json?address=${address}&key=${GOOGLE_API_KEY}`;
  const response = await fetch(url, {
    method: 'GET',
    headers,
  });

  const json = await response.json();
  return json;
};
