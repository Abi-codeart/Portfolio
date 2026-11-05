document.getElementById("signupForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var dob = document.getElementById("dob").value;
    var gender = document.getElementById("gender").value;
    var mobile = document.getElementById("mobile").value;
    var email = document.getElementById("email").value;
    var address = document.getElementById("address").value;
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    if (name == "" || dob == "" || gender == "" ||
        mobile == "" || email == "" || address == "" ||
        username == "" || password == "" || confirmPassword == "") {

        alert("Please fill all details");

    }
    else if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Enter a valid 10-digit mobile number");

    }
    else if (password.length < 6) {

        alert("Password must contain at least 6 characters");

    }
    else if (password != confirmPassword) {

        alert("Passwords do not match");

    }
    else {

        alert("Registration Successful!");

        window.location.href = "index.html";

    }

});