import { useState, useCallback } from 'react';

const useForm = (initialValues = {}, validators = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value, multiple, selectedOptions } = e.target;

    const newValue = multiple
      ? Array.from(selectedOptions, (o) => o.value)
      : value;

    setValues(prev => ({ ...prev, [name]: newValue }));

    if (validators[name]) {
      const error = validators[name](newValue);
      setErrors(prev => ({ ...prev, [name]: error }));
    }

  }, [validators]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    for (const key in validators) {
      const error = validators[key](values[key]);
      if (error) newErrors[key] = error;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [validators, values]);

  return {
    values,
    errors,
    handleChange,
    resetForm,
    validateAll,
    setValues,
  };
};

export default useForm;
