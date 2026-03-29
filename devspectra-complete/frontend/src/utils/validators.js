export const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
export const validateContact = ({ name, email, message }) => {
  const e = {};
  if (!name.trim()) e.name = 'Name is required';
  if (!isValidEmail(email)) e.email = 'Enter a valid email';
  if (!message.trim()) e.message = 'Message is required';
  return e;
};
