
  // ================= SIGN UP ==================
  var signupName = document.getElementById("signupName");
  var signupEmail = document.getElementById("signupEmail");
  var signupPassword = document.getElementById("signupPassword");
  var signupMsg = document.getElementById("signupMsg");
  var signupBtn = document.getElementById("signupBtn");

  var users;

  if (localStorage.getItem("usersList") !== null) {
    users = JSON.parse(localStorage.getItem("usersList"));
  } else {
    users = [];
  }

  if (signupBtn) {
    signupBtn.addEventListener("click", function () {
      var user = {
        name: signupName.value.trim(),
        email: signupEmail.value.trim(),
        password: signupPassword.value.trim()
      };

      if (user.name === "" || user.email === "" || user.password === "") {
        signupMsg.innerText = "All inputs are required!";
        signupMsg.style.color = "red";
        return;
      }

      var isExist = false;
      for (var i = 0; i < users.length; i++) {
        if (users[i].email === user.email) {
          isExist = true;
          break;
        }
      }

      if (isExist) {
        signupMsg.innerText = "This account is already registered!";
        signupMsg.style.color = "red";
      } else {
        users.push(user);
        localStorage.setItem("usersList", JSON.stringify(users));
        signupMsg.innerText = "Success!";
        signupMsg.style.color = "green";

        signupName.value = "";
        signupEmail.value = "";
        signupPassword.value = "";
      }
    });
  }

  // ================= SIGN IN ==================
  var signinEmail = document.getElementById("signinEmail");
  var signinPassword = document.getElementById("signinPassword");
  var signinMsg = document.getElementById("signinMsg");
  var loginBtn = document.getElementById("loginBtn");

  if (loginBtn) {
    loginBtn.addEventListener("click", function () {
      var email = signinEmail.value.trim();
      var password = signinPassword.value.trim();

      if (email === "" || password === "") {
        signinMsg.innerText = "All inputs are required!";
        signinMsg.style.color = "red";
        return;
      }

      var foundUser = null;

      for (var i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
          foundUser = users[i];
          break;
        }
      }

      if (foundUser) {
        signinMsg.innerText = "Login successful!";
        signinMsg.style.color = "green";

        localStorage.setItem("currentUser", JSON.stringify(foundUser));

        window.location.href = "home.html";
      } else {
        signinMsg.innerText = "Email or Password is incorrect!";
        signinMsg.style.color = "red";
      }
    });
  }

  // ================= HOME PAGE ==================
  var username = document.getElementById("username");
  var logoutBtn = document.getElementById("logoutBtn");

  var currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser && username) {
    username.innerText = "Welcome " + currentUser.name;
  } else {
    if (username) {
      window.location.href = "index.html";
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  }
