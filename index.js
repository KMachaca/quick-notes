const { createNote, listNotes, deleteNote } = require('./notes');
const { validateNote } = require('./validation');

function addNote(title, body) {
  const result = validateNote(title, body);
  if (!result.valid) {
    console.error('Error:', result.error);
    return null;
  }
  const note = createNote(title, body);
  console.log('Note created:', note);
  return note;
}

// Quick demo
addNote('Buy groceries', 'Milk, eggs, bread');
addNote('Read book', 'Finish chapter 3 of Pro Git');
addNote('', 'This should fail');

console.log('\nAll notes:', listNotes());

deleteNote(1);
console.log('\nAfter deleting note 1:', listNotes());