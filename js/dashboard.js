/*====================================
        CAMPUS CONNECT DASHBOARD
=====================================*/

// -------------------------------
// Check Login Session
// -------------------------------

const student = JSON.parse(localStorage.getItem("student"));

if(!student){

    alert("Please Login First");

    window.location.href="login.html";

}

// -------------------------------
// Welcome User
// -------------------------------

const welcome = document.getElementById("welcome");

if(welcome){

welcome.innerHTML =

`Welcome, ${student.name} 👋`;

}

// -------------------------------
// Dashboard Statistics
// -------------------------------

const notes = JSON.parse(localStorage.getItem("notes")) || [];

const notesCount = document.getElementById("notesCount");

if(notesCount){

notesCount.innerHTML = notes.length;

}

// -------------------------------
// Recent Activity
// -------------------------------

const recentActivity = document.getElementById("recentActivity");

if(recentActivity){

if(notes.length===0){

recentActivity.innerHTML =

"<p>No Notes Available.</p>";

}

else{

let output="";

notes.slice().reverse().forEach(note=>{

output+=`

<div class="activity-card">

<h3>${note.title}</h3>

<p>${note.description}</p>

<small>${note.date}</small>

</div>

`;

});

recentActivity.innerHTML=output;

}

}

// -------------------------------
// Live Clock
// -------------------------------

function updateClock(){

const now = new Date();

const options = {

weekday:"long",

year:"numeric",

month:"long",

day:"numeric"

};

const date = now.toLocaleDateString("en-IN",options);

const time = now.toLocaleTimeString();

const clock=document.getElementById("clock");

if(clock){

clock.innerHTML=

`${date}<br>${time}`;

}

}

setInterval(updateClock,1000);

updateClock();

// -------------------------------
// Logout
// -------------------------------

const logoutBtn=document.getElementById("logout");

if(logoutBtn){

logoutBtn.addEventListener("click",()=>{

localStorage.removeItem("student");

window.location.href="login.html";

});

}

/*====================================
    DARK MODE
====================================*/

const themeBtn = document.getElementById("themeBtn");

if(themeBtn){

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if(savedTheme==="dark"){

document.body.classList.add("dark");

themeBtn.innerHTML="☀️ Light Mode";

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

themeBtn.innerHTML="☀️ Light Mode";

}else{

localStorage.setItem("theme","light");

themeBtn.innerHTML="🌙 Dark Mode";

}

});

}

/*====================================
    ANIMATED COUNTERS
====================================*/

function animateCounter(id,target){

const element=document.getElementById(id);

if(!element) return;

let count=0;

const speed=20;

const increment=Math.ceil(target/60);

const timer=setInterval(()=>{

count+=increment;

if(count>=target){

count=target;

clearInterval(timer);

}

element.innerHTML=count;

},speed);

}

animateCounter("notesCount",notes.length);
animateCounter("eventCount",12);
animateCounter("lostCount",5);
animateCounter("studentCount",520);

/*====================================
    NOTIFICATION
====================================*/

function showNotification(message){

const notification=document.createElement("div");

notification.className="toast";

notification.innerHTML=message;

document.body.appendChild(notification);

setTimeout(()=>{

notification.classList.add("show");

},100);

setTimeout(()=>{

notification.remove();

},3500);

}

setTimeout(()=>{

showNotification("🎉 Welcome to Campus Connect!");

},1000);

/*====================================
    QUICK ACTION BUTTONS
====================================*/

document.querySelectorAll(".action-card").forEach(card=>{

card.addEventListener("click",()=>{

const page=card.dataset.page;

if(page){

window.location.href=page;

}

});

});

/*====================================
    PROFILE DROPDOWN
====================================*/

const profile=document.querySelector(".user");

if(profile){

profile.addEventListener("click",()=>{

document.querySelector(".profile-menu")?.classList.toggle("active");

});

}