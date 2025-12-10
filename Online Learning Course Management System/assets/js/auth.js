// =========================
// REGISTER USER
// =========================
let registerForm = document.getElementById("registerForm");
if (registerForm) {

    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let roleEl = document.getElementById("userRole") || document.getElementById("role");
        let role = roleEl ? roleEl.value : '';
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let pass = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Validate role selection
        if (!role) {
            alert('Please select a user type (Student or Instructor).');
            return;
        }

        // Prevent duplicate email
        if (users.some(u => u.email === email)) {
            alert("Email already exists!");
            return;
        }

        users.push({ role, name, email, pass });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");
        location.href = "login.html";
    });
}


// =========================
// LOGIN USER
// =========================
let loginForm = document.getElementById("loginForm");
if (loginForm) {

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let pass = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let user = users.find(u => u.email === email && u.pass === pass);

        if (!user) {
            alert("Invalid Email or Password");
            return;
        }

        // Save active user
        localStorage.setItem("activeUser", JSON.stringify(user));

        // Redirect based on role
        if (user.role === "student") {
            location.href = "student-dashboard.html";
        } else {
            location.href = "instructor-dashboard.html";
        }
    });
}
