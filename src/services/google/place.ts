import { GOOGLE_API_URL, GOOGLE_API_KEY } from '../../constants';

export const autocomplete = async ({ search } : { search: string }) => {
  const headers = {
    'Content-Type': 'application/json;charset=utf-8',
    'X-Requested-With': 'XMLHttpRequest',
  };
  const url = `${GOOGLE_API_URL}place/autocomplete/json?key=${GOOGLE_API_KEY}&language=en&input=${search}&components=country:se`;
  const response = await fetch(url, {
    method: 'GET',
    headers,
  });

  const json = await response.json();
  return json;
};

export const getPlaceDetail = async ({ place_id } : { place_id: string }) => {
  const headers = {
    'Content-Type': 'application/json;charset=utf-8',
    'X-Requested-With': 'XMLHttpRequest',
  };
  const url = `${GOOGLE_API_URL}place/details/json?key=${GOOGLE_API_KEY}&place_id=${place_id}&fields=geometry,address_component,formatted_address`;
  const response = await fetch(url, {
    method: 'GET',
    headers,
  });

  const json = await response.json();
  return json;
};
