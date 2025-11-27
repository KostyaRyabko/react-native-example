import validate from 'validate.js';

export const validateField = (field, rules) => {
  const errors = validate({ field }, { field: rules });
  if (errors !== undefined && errors.field !== undefined) {
    return errors.field;
  }
  return false;
};

export const validateFields = (fields, rules) => {
  const errors = validate(fields, rules);
  if (errors !== undefined) {
    return errors;
  }
  return [];
};
