/*=====================================
        PROFILE MODULE
======================================*/

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const semesterInput = document.getElementById("semester");
const phoneInput = document.getElementById("phone");
const skillsInput = document.getElementById("skills");

const saveProfile = document.getElementById("saveProfile");

const previewImage = document.getElementById("previewImage");
const profileImage = document.getElementById("profileImage");

loadProfile();

/*==========================
      SAVE PROFILE
===========================*/

saveProfile.addEventListener("click",()=>{

const profile={

name:nameInput.value,

email:emailInput.value,

department:departmentInput.value,

semester:semesterInput.value,

phone:phoneInput.value,

skills:skillsInput.value,

image:previewImage.src

};

localStorage.setItem(

"profile",

JSON.stringify(profile)

);

updateProgress();

showToast("✅ Profile Saved");

});

/*==========================
      LOAD PROFILE
===========================*/

function loadProfile(){

const profile=JSON.parse(

localStorage.getItem("profile")

);

if(!profile) return;

nameInput.value=profile.name;

emailInput.value=profile.email;

departmentInput.value=profile.department;

semesterInput.value=profile.semester;

phoneInput.value=profile.phone;

skillsInput.value=profile.skills;

previewImage.src=profile.image;

updateProgress();

}

/*=====================================
      IMAGE PREVIEW
======================================*/

profileImage.addEventListener("change",(e)=>{

const file=e.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(event){

previewImage.src=event.target.result;

};

reader.readAsDataURL(file);

});

/*=====================================
      PROFILE PROGRESS
======================================*/

function updateProgress(){

let fields=0;

const data=[

nameInput.value,
emailInput.value,
departmentInput.value,
semesterInput.value,
phoneInput.value,
skillsInput.value

];

data.forEach(value=>{

if(value.trim()!==""){

fields++;

}

});

const percentage=Math.round((fields/6)*100);

document.getElementById("progressFill").style.width=percentage+"%";

document.getElementById("progressText").innerHTML=

percentage+"% Completed";

}

/*=====================================
      AUTO SAVE
======================================*/

const inputs=document.querySelectorAll(

"input, textarea"

);

inputs.forEach(input=>{

input.addEventListener("keyup",()=>{

saveProfile.click();

});

});

/*=====================================
      TOAST MESSAGE
======================================*/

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

/*=====================================
      RESET PROFILE
======================================*/

function resetProfile(){

if(confirm("Reset Profile?")){

localStorage.removeItem("profile");

location.reload();

}

}

updateProgress();