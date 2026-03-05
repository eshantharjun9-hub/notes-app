const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

function loadNotes() {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => createNote(note));
}

function saveNotes() {
    const notesText = document.querySelectorAll("textarea");
    const notes = [];

    notesText.forEach(note => notes.push(note.value));

    localStorage.setItem("notes", JSON.stringify(notes));
}

function createNote(text = "") {

    const note = document.createElement("div");
    note.classList.add("note");

    note.innerHTML = `
        <span class="delete">🗑</span>
        <textarea placeholder="Write something...">${text}</textarea>
    `;

    const deleteBtn = note.querySelector(".delete");
    const textarea = note.querySelector("textarea");

    deleteBtn.addEventListener("click", () => {
        note.style.transform = "scale(0)";
        setTimeout(() => {
            note.remove();
            saveNotes();
        }, 200);
    });

    textarea.addEventListener("input", saveNotes);

    notesContainer.appendChild(note);
}

addBtn.addEventListener("click", () => createNote());

loadNotes();