export const isValidEmail = (email) => {
  if (!email) return true;

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidUrl = (url) => {
  if (!url) return true;

  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === 'http:' ||
      parsed.protocol === 'https:'
    );
  } catch {
    return false;
  }
};

export const isValidPhone = (phone) => {
  if (!phone) return true;

  return /^[+()\d\s-]{6,20}$/.test(phone);
};