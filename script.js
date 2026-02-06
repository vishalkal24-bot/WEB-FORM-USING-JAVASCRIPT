function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value; 
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (name == "") {
        alert("Name field cannot be empty.");
        return false;
    }
    if (email == "") {
        alert("Email field cannot be empty.");
        return false;
    }
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address (e.g., user@example.com).");
        return false;
    }
    if (mobile == "") {
        alert("Mobile number cannot be empty.");
        return false;
    }
    if (isNaN(mobile)) {
        alert("Mobile number must not contain letters or special characters.");
        return false;
    }
    if (mobile.length != 10) {
        alert("Mobile number must be exactly 10 digits.");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}