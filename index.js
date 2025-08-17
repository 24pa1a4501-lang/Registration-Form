document
  .getElementById("registerForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document
      .getElementById("confirmPassword")
      .value.trim();
    let message = document.getElementById("message");

    if (username.length < 3) {
      message.style.color = "red";
      message.textContent = "Username must be at least 3 characters.";
      return;
    }

    if (!email.includes("@")) {
      message.style.color = "red";
      message.textContent = "Enter a valid email address.";
      return;
    }

    if (password.length < 6) {
      message.style.color = "red";
      message.textContent = "Password must be at least 6 characters.";
      return;
    }

    if (password !== confirmPassword) {
      message.style.color = "red";
      message.textContent = "Passwords do not match.";
      return;
    }

    message.style.color = "green";
    message.textContent = "Registration successful 🎉";
    document.getElementById("registerForm").reset();
  });
