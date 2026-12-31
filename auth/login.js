const loginForm = document.querySelector("form");
const userEmail = document.querySelector("#userEmail");
const userPass = document.querySelector("#userPass");
const userRegister = document.querySelector("#userRegister");
const loginError = document.querySelector("#loginError");
const spinnerLog = document.querySelector("#spinnerLog");

userRegister.addEventListener("click", function (e) {
  e.preventDefault();
  location.href = "register.html";
});

/* login locale su localStorage (compatibile con deploy statico su Vercel) */
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  spinnerLog.classList.remove("d-none");

  const email = userEmail.value.trim();
  const password = userPass.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!foundUser) {
    spinnerLog.classList.add("d-none");
    loginError.textContent = "Email o password non corrette";
    loginForm.reset();
    return;
  }

  const fakeToken = "demo-token-" + Date.now();
  localStorage.setItem("accessToken", fakeToken);
  localStorage.setItem(
    "loggedUser",
    JSON.stringify({ email: foundUser.email, userName: foundUser.userName })
  );

  loginError.textContent = "Login corretto, accesso al tuo profilo";
  setTimeout(() => {
    location.href = "../index.html";
  }, 1500);
});