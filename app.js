const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});

// SIGN UP HANDLER
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("signupUsername").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (localStorage.getItem(username)) {
    alert("Username already exists!");
  } else {
    localStorage.setItem(username, password);
    alert("Sign-up successful! Please log in.");
    container.classList.remove("sign-up-mode");
  }
});

// LOGIN HANDLER
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const storedPassword = localStorage.getItem(username);

  if (storedPassword && storedPassword === password) {
    alert("Login successful!");
    window.location.href = "home.html"; // Change to actual homepage
  } else {
    alert("Invalid username or password!");
  }
});