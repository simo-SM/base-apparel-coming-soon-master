const form = document.getElementById("form");
const email = document.getElementById("email");
const errorIcon = document.querySelector(".error-icon");
const errorText = document.querySelector(".error-text");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const emailValue = email.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailValue)) {
    showError();
  } else {
    hideError();
    
    email.value = "";
  }
});

function showError() {
  email.classList.add("error");
  errorIcon.style.display = "block";
  errorText.style.display = "block";
}

function hideError() {
  email.classList.remove("error");
  errorIcon.style.display = "none";
  errorText.style.display = "none";
}
