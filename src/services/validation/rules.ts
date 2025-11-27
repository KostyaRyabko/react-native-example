const phone = {
  presence: { allowEmpty: false },
  format: {
    pattern: /^\d{10}$/,
  },
  length: {
    minimum: 10,
    maximum: 10,
  },
};

const email = {
  presence: { allowEmpty: false },
  email: true,
};

export const phoneRule = {
  phone,
};

export const fullPhoneRule = {
  phone: {
    presence: { allowEmpty: false },
    format: {
      pattern: /^\+46\d{9}$/,
    },
    length: {
      minimum: 12,
      maximum: 12,
    },
  },
};

export const emailRule = {
  email,
};
