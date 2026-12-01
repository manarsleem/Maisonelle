let email = document.getElementById("email");
let password = document.getElementById("password");
let check = document.getElementById("check");
let loginBtn = document.getElementById("sign_in");

// تعبئة الإيميل تلقائياً إذا كان محفوظاً مسبقاً
let savedUser = JSON.parse(localStorage.getItem("loggedInUser"));
if (localStorage.getItem("loggedIn") === "true" && savedUser) {
  let users = JSON.parse(localStorage.getItem("users")) || {};
  let foundEmail = Object.keys(users).find(
    (key) =>
      users[key].firstName === savedUser.firstName &&
      users[key].password === savedUser.password
  );
  if (foundEmail) email.value = foundEmail;
}

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let emailVal = email.value.trim().toLowerCase();
  let passVal = password.value.trim();

  if (emailVal === "" || passVal === "") {
    alert("Please Enter your data");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  let user = users[emailVal];

  if (user && user.password === passVal) {
  
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    localStorage.setItem("loggedIn", "true");

    setTimeout(() => {
      window.location = "index.html";
    }, 1500);
  } else {
    alert("Username or Password are not correct");
  }
});