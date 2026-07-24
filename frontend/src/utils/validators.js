export const validators = {
  required: (msg = 'This field is required') => ({ required: msg }),
  email: { pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' } },
  minLength: (n) => ({ minLength: { value: n, message: `Minimum ${n} characters required` } }),
  maxLength: (n) => ({ maxLength: { value: n, message: `Maximum ${n} characters allowed` } }),
  phone: { pattern: { value: /^[0-9]{10}$/, message: 'Enter a valid 10-digit phone number' } },
  password: { minLength: { value: 6, message: 'Password must be at least 6 characters' } },
  positiveNumber: { validate: (v) => parseFloat(v) >= 0 || 'Must be a positive number' },
  url: { pattern: { value: /^https?:\/\/.+/, message: 'Must be a valid URL starting with http(s)://' } },
}