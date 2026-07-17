/*====================================
        ADMIN DASHBOARD
=====================================*/

const student = JSON.parse(localStorage.getItem("student"));

const notes = JSON.parse(localStorage.getItem("notes")) || [];

const events = JSON.parse(localStorage.getItem("events")) || [];

const items = JSON.parse(localStorage.getItem("items")) || [];

/* Statistics */

document.getElementById("studentTotal").innerHTML=

student ? 1 : 0;

document.getElementById("noteTotal").innerHTML=

notes.length;

document.getElementById("eventTotal").innerHTML=

events.length;

document.getElementById("itemTotal").innerHTML=

items.length;

/* Student Table */

const table=document.getElementById("studentTable");

if(student){

table.innerHTML=`

<tr>

<td>${student.name}</td>

<td>${student.email}</td>

<td>${student.department}</td>

<td>${student.semester}</td>

<td>${student.phone}</td>

</tr>

`;

}

/*====================================
        SEARCH STUDENT
=====================================*/

const search=document.getElementById("adminSearch");

search.addEventListener("keyup",()=>{

const keyword=search.value.toLowerCase();

const rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{

const text=row.innerText.toLowerCase();

row.style.display=text.includes(keyword)

? ""

: "none";

});

});

/*====================================
        EXPORT CSV
=====================================*/

function exportCSV(){

if(!student){

alert("No Student Data");

return;

}

let csv=

"Name,Email,Department,Semester,Phone\n";

csv+=

`${student.name},${student.email},${student.department},${student.semester},${student.phone}`;

const blob=new Blob([csv],{

type:"text/csv"

});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="students.csv";

a.click();

URL.revokeObjectURL(url);

}

/*====================================
        DELETE STUDENT
=====================================*/

function deleteStudent(){

if(confirm("Delete Student Record?")){

localStorage.removeItem("student");

location.reload();

}

}

/*====================================
        TOAST
=====================================*/

function showToast(message){

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.remove();

},3000);

}

showToast("Admin Dashboard Loaded");