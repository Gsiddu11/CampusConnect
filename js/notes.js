/*=========================================
        CAMPUS CONNECT NOTES MODULE
==========================================*/

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editId = null;

// Elements

const title = document.getElementById("title");
const category = document.getElementById("category");
const description = document.getElementById("description");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");
const search = document.getElementById("search");


// Load Notes

displayNotes();

/*=========================================
        SAVE NOTE
==========================================*/

saveBtn.addEventListener("click", saveNote);

function saveNote(){

    if(title.value==="" || description.value===""){

        alert("Please fill all fields");

        return;

    }

    if(editId===null){

        notes.push({

            id:Date.now(),

            title:title.value,

            category:category.value,

            description:description.value,

            pinned:false,

            favorite:false,

            date:new Date().toLocaleString()

        });

    }

    else{

        notes = notes.map(note=>{

            if(note.id===editId){

                note.title=title.value;

                note.category=category.value;

                note.description=description.value;

            }

            return note;

        });

        editId=null;

        saveBtn.innerHTML="Save Note";

    }

    localStorage.setItem("notes",JSON.stringify(notes));

    clearForm();

    displayNotes();

}

/*=========================================
        DISPLAY NOTES
==========================================*/

function displayNotes(){

notesContainer.innerHTML="";

notes.sort((a,b)=>b.pinned-a.pinned);

notes.forEach(note=>{

notesContainer.innerHTML+=`

<div class="note-card">

<div class="note-top">

<h3>${note.title}</h3>

<span>${note.category}</span>

</div>

<p>${note.description}</p>

<small>${note.date}</small>

<div class="buttons">

<button onclick="editNote(${note.id})">

✏ Edit

</button>

<button onclick="deleteNote(${note.id})">

🗑 Delete

</button>

<button onclick="pinNote(${note.id})">

📌

</button>

<button onclick="favoriteNote(${note.id})">

⭐

</button>

</div>

</div>

`;

});

}

/*=========================================
        CLEAR FORM
==========================================*/

function clearForm(){

title.value="";

description.value="";

category.selectedIndex=0;

}

/*=========================================
        DELETE NOTE
==========================================*/

function deleteNote(id){

    if(confirm("Are you sure you want to delete this note?")){

        notes = notes.filter(note => note.id !== id);

        localStorage.setItem("notes", JSON.stringify(notes));

        showToast("🗑 Note Deleted");

        displayNotes();

    }

}

/*=========================================
        EDIT NOTE
==========================================*/

function editNote(id){

    const note = notes.find(note => note.id === id);

    if(!note) return;

    title.value = note.title;

    category.value = note.category;

    description.value = note.description;

    editId = id;

    saveBtn.innerHTML = "Update Note";

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

/*=========================================
        PIN NOTE
==========================================*/

function pinNote(id){

    notes = notes.map(note=>{

        if(note.id===id){

            note.pinned = !note.pinned;

        }

        return note;

    });

    localStorage.setItem("notes",JSON.stringify(notes));

    displayNotes();

}

/*=========================================
        FAVORITE NOTE
==========================================*/

function favoriteNote(id){

    notes = notes.map(note=>{

        if(note.id===id){

            note.favorite = !note.favorite;

        }

        return note;

    });

    localStorage.setItem("notes",JSON.stringify(notes));

    displayNotes();

}

/*=========================================
        SEARCH NOTES
==========================================*/

search.addEventListener("keyup",()=>{

    const keyword = search.value.toLowerCase();

    const filtered = notes.filter(note=>

        note.title.toLowerCase().includes(keyword) ||

        note.description.toLowerCase().includes(keyword) ||

        note.category.toLowerCase().includes(keyword)

    );

    renderFiltered(filtered);

});

function renderFiltered(list){

    notesContainer.innerHTML="";

    list.forEach(note=>{

        notesContainer.innerHTML+=`

<div class="note-card">

<div class="note-top">

<h3>${note.title}</h3>

<span>${note.category}</span>

</div>

<p>${note.description}</p>

<small>${note.date}</small>

<div class="buttons">

<button onclick="editNote(${note.id})">✏ Edit</button>

<button onclick="deleteNote(${note.id})">🗑 Delete</button>

<button onclick="pinNote(${note.id})">📌</button>

<button onclick="favoriteNote(${note.id})">⭐</button>

</div>

</div>

`;

    });

}

const noteFile=document.getElementById("noteFile");

const fileName=document.getElementById("fileName");

let uploadedFile="";

noteFile.addEventListener("change",()=>{

const file=noteFile.files[0];

if(!file)return;

fileName.innerHTML=file.name;

const reader=new FileReader();

reader.onload=function(e){

uploadedFile=e.target.result;

};

reader.readAsDataURL(file);

});

/*=========================================
        TOAST MESSAGE
==========================================*/

function showToast(message){

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.remove();

    },3000);

}