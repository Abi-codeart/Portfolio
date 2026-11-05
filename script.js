var form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var message = document.getElementById("message");

    if (email == "" || password == "") {
        message.style.color = "red";
        message.innerHTML = "Please fill all fields";
    }
    else if (password.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 6 characters";
    }
    else {
        window.location.href="home.html";
    }

});

document.getElementById("showPassword").addEventListener("change", function() {

    var password = document.getElementById("password");

    if (this.checked) {
        password.type = "text";
    }
    else {
        password.type = "password";
    }

});