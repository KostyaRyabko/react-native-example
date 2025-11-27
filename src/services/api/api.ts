import axios from 'axios';

const api = {
  get: async (url, customHeaders = {}) => {
    try {
      const response = await axios.get(url, { headers: customHeaders });
      return {
        code: response.status,
        status: 'success',
        data: response.data,
      };
    } catch (error) {
      return handleError(error);
    }
  },

  post: async (url, params = {}, customHeaders = {}) => {
    try {
      const headers = getHeaders(params, customHeaders);
      const response = await axios.post(url, params, { headers })

      return {
        code: response.status,
        status: 'success',
        data: response.data,
      };
    }
    catch (error) {
      return handleError(error);
    }
  },

  put: async (url, params = {}, customHeaders = {}) => {
    try {
      const headers = getHeaders(params, customHeaders);
      const response = await axios.put(url, params, { headers });
      return {
        code: response.status,
        status: 'success',
        data: response.data,
      };
    } catch (error) {
      return handleError(error);
    }
  },

  delete: async (url, customHeaders = {}) => {
    try {
      const response = await axios.delete(url, { headers: customHeaders });
      return {
        code: response.status,
        status: 'success',
        data: response.data,
      };
    } catch (error) {
      return handleError(error);
    }
  },
};

const getHeaders = (params, customHeaders) => {
  const defaultHeaders = {
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json',
  };

  if (!(params instanceof FormData)) {
    defaultHeaders['Content-Type'] = 'application/json;charset=utf-8';
  } else {
    defaultHeaders['Content-Type'] = 'multipart/form-data';
  }

  return { ...defaultHeaders, ...customHeaders };
};

const handleError = (error) => {
  let errorMessage = 'Network error';
  let errorCode = 'network';
  console.log(JSON.stringify(error));

  if (error.response) {
    errorMessage = error.response.data?.messages || error.response.data || error.response.statusText || 'Error occurred';
    errorCode = error.response.status;
  } else if (error.request) {
    errorMessage = 'No response from server';
  } else {
    errorMessage = error.message;
  }

  console.log('API Error:', errorMessage);

  return {
    code: errorCode,
    status: 'error',
    messages: errorMessage,
  };
};

export default api;
