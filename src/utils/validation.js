const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_RE.test(String(email || '').trim());
}

export function validateCheckout(values) {
  const errors = {};
  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const phoneDigits = String(values.phone || '').replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.address?.trim() || values.address.trim().length < 5) {
    errors.address = 'Please enter your street delivery address.';
  }
  if (!values.city?.trim() || values.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (!values.paymentMethod) {
    errors.paymentMethod = 'Please choose a payment method.';
  }
  return errors;
}

export function validateContact(values) {
  const errors = {};
  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject?.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message?.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  }
  return errors;
}
