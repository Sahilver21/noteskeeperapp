let notes = JSON.parse(localStorage.getItem("notes")) || [];

// SESSION CHECK
if (localStorage.getItem("user")) {
    showApp();
}

// LOGIN
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user && pass) {
        localStorage.setItem("user", user);
        showApp();
    } else {
        alert("Enter credentials");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("user");
    location.reload();
}

// SHOW APP
function showApp() {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("appSection").style.display = "block";
    document.getElementById("profile").innerText =
        "Welcome, " + localStorage.getItem("user");

    renderNotes();
}

// ADD NOTE
function addNote() {
    const title = document.getElementById("noteTitle").value;
    const content = document.getElementById("noteContent").value;

    if (!title || !content) {
        alert("Fill all fields");
        return;
    }

    const note = {
        id: Date.now(),
        title: title,
        content: content
    };

    notes.push(note);
    saveNotes();
    clearInputs();
    renderNotes();
}

// SAVE NOTES
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// CLEAR INPUT
function clearInputs() {
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
}

// RENDER NOTES
function renderNotes(filtered = notes) {
    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    filtered.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <h4 contenteditable="true"
                onblur="updateNote(${note.id}, 'title', this.innerText)">
                ${note.title}
            </h4>

            <p contenteditable="true"
               onblur="updateNote(${note.id}, 'content', this.innerText)">
               ${note.content}
            </p>

            <button onclick="deleteNote(${note.id})">Delete</button>
        `;

        container.appendChild(div);
    });
}

// UPDATE NOTE (AUTO SAVE)
function updateNote(id, field, value) {
    notes = notes.map(n => {
        if (n.id === id) {
            n[field] = value;
        }
        return n;
    });

    saveNotes();
}

// DELETE NOTE
function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    saveNotes();
    renderNotes();
}

// SEARCH
function searchNotes() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();

    const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword)
    );

    renderNotes(filtered);
}