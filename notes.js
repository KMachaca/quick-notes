const notes = [];
let nextId = 1;

function createNote(title, body) {
  const note = { id: nextId++, title, body, createdAt: new Date() };
  notes.push(note);
  return note;
}

function listNotes() {
  return notes;
}

function deleteNote(id) {
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return false;
  notes.splice(index, 1);
  return true;
}

function countNotes() {
  return notes.length;
}

module.exports = { createNote, listNotes, deleteNote, countNotes };
