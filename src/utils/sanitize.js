export const sanitizeValue = (value) => {
  if (!value) return '';
  return String(value)
    .trim()
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
};

export const sanitizeUrl = (url) => {
  if (!url) return '';

  try {
    const parsed = new URL(url);

    if (
      parsed.protocol === 'http:' ||
      parsed.protocol === 'https:'
    ) {
      return parsed.toString();
    }

    return '';
  } catch {
    return '';
  }
};