//selecting elements
const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

//stopping the page refresh on submit
todo:
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    checkInputs();
})

//Reading input values

function checkInputs(){
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();
    console.log(usernameValue,emailValue,passwordValue,password2Value);
    /* trim() removes extra spaces
    console.log is for debugging */

    //Validating username:

     if (usernameValue === "") {
    showError(username, "Username is required");
  } else if (usernameValue.length < 3) {
    showError(username, "Username must be at least 3 characters");
  } else {
    showSuccess(username);
  }

  // Email
  if (emailValue === "") {
    showError(email, "Email is required");
  } else if (!isValidEmail(emailValue)) {
    showError(email, "Email is not valid");
  } else {
    showSuccess(email);
  }

  // Password
  if (passwordValue === "") {
    showError(password, "Password is required");
  } else if (passwordValue.length < 6) {
    showError(password, "Password must be at least 6 characters");
  } else {
    showSuccess(password);
  }

  // Confirm Password
  if (password2Value === "") {
    showError(password2, "Please confirm your password");
  } else if (passwordValue !== password2Value) {
    showError(password2, "Passwords do not match");
  } else {
    showSuccess(password2);
  }

}
function showError(input, message) {
    const parent=input.parentElement; // eg username input ko parent, username div
   const error= parent.querySelector(".error");

   error.innerText=message;
    parent.classList.add("input-error");
    parent.classList.remove("success");
}
function showSuccess(input) {
    const parent=input.parentElement;
    const error= parent.querySelector(".error");

   error.innerText="";
    parent.classList.add("success");
    parent.classList.remove("input-error");
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

