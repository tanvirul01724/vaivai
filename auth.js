import { getAuth, onAuthStateChanged, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import { app } from "./firebase.js";

const auth = getAuth(app);

/* 🔒 PAGE PROTECTION */
onAuthStateChanged(auth, (user) => {
  if (!user && 
     (window.location.pathname.includes("info.html") ||
      window.location.pathname.includes("dashboard.html"))) {
    window.location.href = "login.html";
  }
});

/* 🔑 LOGIN FUNCTION */
window.login = function () {

  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, pass)
  .then(() => {
    window.location.href = "info.html";
  })
  .catch(err => alert(err.message));
};