// Show / Hide Password

const toggleBtn = document.getElementById("togglePassword");

if(toggleBtn){

toggleBtn.addEventListener("click",()=>{

const password=document.getElementById("password");

if(password.type==="password"){

password.type="text";

toggleBtn.innerHTML="🙈";

}else{

password.type="password";

toggleBtn.innerHTML="👁";

}

});

}

// Login

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const student=JSON.parse(localStorage.getItem("student"));

if(student && student.email===email && student.password===password){

alert("Login Successful!");

window.location.href="dashboard.html";

}else{

alert("Invalid Email or Password");

}

});

}

/* Register */

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",(e)=>{

e.preventDefault();

const password = document.getElementById("password").value;

const confirmPassword = document.getElementById("confirmPassword").value;

if(password !== confirmPassword){

alert("Passwords do not match.");

return;

}

const student = {

name:document.getElementById("name").value,

studentId:document.getElementById("studentId").value,

department:document.getElementById("department").value,

semester:document.getElementById("semester").value,

phone:document.getElementById("phone").value,

email:document.getElementById("email").value,

password:password

};

localStorage.setItem(

"student",

JSON.stringify(student)

);

alert("Registration Successful!");

window.location.href="login.html";

});

}