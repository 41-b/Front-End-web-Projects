const addNote = document.getElementById('add');
const save = document.getElementById('save');
const clear = document.getElementById('delete');
const note = document.getElementById('note');
const noteSpace = document.getElementById('container2');
let notesTaken;


addNote.addEventListener('click', ()=>{
    
    noteSpace.style.display = 'block';
});
save.addEventListener('click', ()=>{
    notesTaken = note.value;

   
    
    const JSONNotes = JSON.stringify(notesTaken);
    const note2 = JSON.parse(JSONNotes);
    console.log(note2);

    // localStorage.setItem('notes', JSON.stringify(notesTaken));

});
clear.addEventListener('click', ()=>{
    note.value = ' ';
});
// const notesAfter = JSON.parse(localStorage.getItem('notes'));
// console.log(notesAfter);