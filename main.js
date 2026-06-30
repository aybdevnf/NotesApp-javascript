const noteBtn = document.querySelector('.add-btn');
const notesContainer = document.querySelector('.container');
let notes = JSON.parse(localStorage.getItem('notes')) || []
noteBtn.addEventListener('click',()=>{
  notes.push({content:"", index: notes.length === 0 ? 1 : notes[notes.length - 1].index + 1});
  generateNotes();
});
function saveNotes(){
  localStorage.setItem('notes', JSON.stringify(notes));
}
function generateNotes(){
  saveNotes();
  let html = '';
  notes.forEach((note, index) => {
    html += `<div class="cell-note note-block">
      <div class="note-num">${index+1}</div>
     <textarea class="note-editor note" placeholder="enter your note..." class="note">${note.content}</textarea>
    </div>`
  });
  notesContainer.innerHTML = html;
  document.querySelectorAll('.note-block').forEach((note,index)=>{
    note.addEventListener('dblclick',(note)=>{
      notes.splice(index,1);
      generateNotes();
      saveNotes();
    })
  });
  document.querySelectorAll('.note-editor').forEach((editor, index) => {
    editor.addEventListener('keyup',()=>{
      notes[index].content = editor.value;
      console.log(notes[index]);
      saveNotes();
    })
  });
}

generateNotes();