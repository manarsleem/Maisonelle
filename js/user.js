let userInfo = document.getElementById("user_info");
let userData = document.getElementById("user");
let navIcons = document.querySelector(".nav-icons");
let logOut = document.getElementById("logout");

let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser) {
  navIcons.style.display = "none";
  userInfo.style.display = "flex";
  userData.textContent = "Hello, " + loggedInUser.firstName;
} else {
  navIcons.style.display = "flex";
  userInfo.style.display = "none";
}


// logout
if (logOut) {
  logOut.addEventListener("click", function (e) {
    e.preventDefault();

    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("productsInCart");
    localStorage.removeItem("favoriteProducts");
    localStorage.removeItem("loggedIn");

    
    navIcons.style.display = "flex";
    userInfo.style.display = "none";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 800);
  });
}