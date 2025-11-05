import * as yup from 'yup';

export const loginValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerValidationSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
  college: yup.string().required('College is required'),
  department: yup.string().required('Department is required'),
  section: yup.string().required('Section is required'),
});

export const resourceValidationSchema = yup.object().shape({
  title: yup.string().required('Title is required'),
  description: yup.string(),
  subject: yup.string().required('Subject is required'),
  semester: yup
    .number()
    .typeError('Semester must be a number')
    .min(1, 'Semester must be at least 1')
    .max(10, 'Semester cannot be more than 10')
    .required('Semester is required'),
  tags: yup.string(),
  file: yup.mixed().test('file', 'File is required', (value) => {
    // Only validate file on initial upload, not on edit
    if (value === undefined || value === null) return true;
    return value instanceof File;
  }),
});

export const profileValidationSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  currentPassword: yup.string().when('newPassword', {
    is: (val) => val && val.length > 0,
    then: yup.string().required('Current password is required to change password'),
  }),
  newPassword: yup.string().min(6, 'New password must be at least 6 characters'),
  confirmNewPassword: yup.string().when('newPassword', {
    is: (val) => val && val.length > 0,
    then: yup
      .string()
      .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
      .required('Please confirm your new password'),
  }),
});
