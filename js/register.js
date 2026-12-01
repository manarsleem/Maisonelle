let firstname = document.getElementById("fname");
let lastname = document.getElementById("lname");
let email = document.getElementById("email");
let password = document.getElementById("password");
let registerBtn = document.getElementById("sign_up");

registerBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let fnameVal = firstname.value.trim();
  let lnameVal = lastname.value.trim();
  let emailVal = email.value.trim().toLowerCase();
  let passVal = password.value.trim();

  if (fnameVal === "" || lnameVal === "" || emailVal === "" || passVal === "") {
    alert("Please fill data");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[emailVal]) {
    alert("This email already exists!");
    return;
  }

  users[emailVal] = {
    password: passVal,
    firstName: fnameVal,
    lastName: lnameVal,
  };
  
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created successfully!");

  setTimeout(() => {
    window.location = "login.html";
  }, 1500);
});