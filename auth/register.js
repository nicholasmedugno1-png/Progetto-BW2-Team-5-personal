class NewUser {
  constructor(_email, _password, _userName) {
    this.email = _email;
    this.password = _password;
    this.userName = _userName;
  }
}

const registerForm = document.querySelector("form");
const userName = document.querySelector("#userName");
const userEmail = document.querySelector("#userEmail");
const userPass = document.querySelector("#userPass");
const regMessage = document.querySelector("#regMessage");
const userRegister = document.querySelector("#userRegister");

userRegister.addEventListener("click", function (e) {
  e.preventDefault();
  location.href = "login.html";
});

/* registrazione locale su localStorage */
registerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = userEmail.value.trim();
  const password = userPass.value;
  const name = userName.value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const alreadyExists = users.some((u) => u.email === email);

  if (alreadyExists) {
    regMessage.textContent = "Questa email è già registrata";
    registerForm.reset();
    return;
  }

  const newUser = new NewUser(email, password, name);
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  regMessage.textContent =
    "Registrazione completata, reindirizzamento al login...";
  setTimeout(() => window.location.replace("login.html"), 1500);
});