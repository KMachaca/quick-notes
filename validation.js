function validateNote(title, body) {
  if (!title || title.trim() === '') {
    return { valid: false, error: 'Title is required' };
  }
  if (!body || body.trim() === '') {
    return { valid: false, error: 'Body is required' };
  }
  return { valid: true };
}

module.exports = { validateNote };