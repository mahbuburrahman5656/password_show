let input = document.getElementById("passwordInput");
let button = document.getElementById("submit");
let eyeButton = document.getElementById("eye");
let eyeIcon = document.querySelector("#eye i");

button.addEventListener("click", function() {
  if(input.value == "")
    input.style.border = "1px solid red";
  else;
    
});
eyeButton.addEventListener("click", function() {
  if (input.type === "password") {
    input.type = "text";
    eyeIcon.className = "fa-solid fa-eye-slash";
  } else {
    input.type = "password";
    eyeIcon.className = "fa-solid fa-eye";
  }
});
