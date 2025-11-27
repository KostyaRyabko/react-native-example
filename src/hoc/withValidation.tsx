import React from 'react';
import { validateField, validateFields } from '../services/validation';

function withValidation(Component, validationRules) {
  class Form extends React.Component<{
    onSubmit: Function;
    data: any;
  }> {
    state = {
      errors: {},
      disabled: true,
    };

    _validateForm = (formFields, showErrors = false, customRules = null) => {
      const rules = customRules === null ? validationRules : customRules;
      const _errors = validateFields(formFields, rules);

      const isValid = _errors.length === 0;
      this.setState({
        disabled: !isValid,
      });
      if (showErrors) {
        this.setState({
          errors: {
            ..._errors,
          },
        });
      }
      return isValid;
    };

    _validateField = (fieldName, value) => {
      const { errors } = this.state;
      const error = validateField(value, validationRules[fieldName]);
      if (error) {
        this.setState({
          errors: {
            ...errors,
            [fieldName]: error,
          },
        });
      } else {
        const { [fieldName]: omit, ...restErrors } = errors;
        this.setState({
          errors: {
            ...restErrors,
          },
        });
      }
    };

    render() {
      const { errors, disabled } = this.state;

      return (
        <Component
          errors={errors}
          disabled={disabled}
          validateForm={this._validateForm}
          validateField={this._validateField}
          {...this.props}
        />
      );
    }
  }
  return Form;
}

export default withValidation;
