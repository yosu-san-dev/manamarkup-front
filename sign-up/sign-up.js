import { PanelOpenBtn, PanelCloseBtn, PanelClickOut, MenuBtn, MenuClickOut, SignUp, SignCheck } from "../functions.js";

/* ============================
   Side Panel Section
============================ */

const openBtn = document.getElementById("open-btn");
const closeBtn = document.getElementById("close-btn");
const panel = document.getElementById("slide-panel");
const overlay = document.getElementById("overlay");

PanelOpenBtn(panel, overlay, openBtn);
PanelCloseBtn(panel, overlay, closeBtn);
PanelClickOut(panel, overlay, openBtn);

/* ============================
   Language Button Section
============================ */

const langBtn = document.getElementById("lang-btn");
const langMenu = document.getElementById("lang-menu");

MenuBtn(langBtn, langMenu);
MenuClickOut(langBtn, langMenu);

/* ============================
   Sign Out Button Section
============================ */

const signOutBtn = document.getElementById("sign-out-btn");
const signInBtn = document.getElementById("sign-in-btn");
const signUpBtn = document.getElementById("sign-up-btn");
console.log(signInBtn);
const userSignedIn = true;

SignCheck(signOutBtn, signInBtn, signUpBtn, userSignedIn);

/* ============================
   Sign Up Section
============================ */

const signUpForm = document.getElementById("sign-up-form");
const fullname = document.getElementById("full-name");
const email = document.getElementById("email");
const username = document.getElementById("username");
const password = document.getElementById("password");
const repassword = document.getElementById("repassword");
const alert = document.getElementById("alert");
const submit = document.getElementById("sign-up-submit");


signUpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if(password.value !== repassword.value) {
        alert.style.display = "block";
        alert.textContent = "Passwrods should be similar"
        console.log('Passwrods should be similar');
    } else {
        console.log("Sign up started");
        SignUp(fullname.value, email.value, username.value, password.value);
        console.log("success");
    }
})
    