function saveNote() {
  const noteText = document.getElementById("noteInput").value.trim();
  if (!noteText) return alert("Write something first!");
  
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(noteText);
  localStorage.setItem("notes", JSON.stringify(notes));
  
  document.getElementById("noteInput").value = "";
  showNotes();
}

function showNotes() {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  const list = document.getElementById("notesList");
  list.innerHTML = "";

  notes.forEach((note, i) => {
    const li = document.createElement("li");
    li.textContent = note;
    li.onclick = () => deleteNote(i);
    list.appendChild(li);
  });
}

function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

function clearAll() {
  if (confirm("Clear all notes?")) {
    localStorage.removeItem("notes");
    showNotes();
  }
}

window.onload = showNotes;