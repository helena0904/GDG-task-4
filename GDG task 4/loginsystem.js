function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (username === "helen" && password === "1234") {
    message.textContent = "Login Successful";
    message.style.color = "green";
  } else {
    message.textContent = "Invalid Credentials";
    message.style.color = "red";
  }
}