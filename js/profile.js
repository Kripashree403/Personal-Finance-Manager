import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Check if user is logged in
onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // Display user details
    document.getElementById("name").innerHTML = user.displayName || "Not Available";
    document.getElementById("email").innerHTML = user.email;
    document.getElementById("uid").innerHTML = user.uid;
    document.getElementById("verified").innerHTML = user.emailVerified ? "Yes" : "No";
    document.getElementById("created").innerHTML =
        new Date(user.metadata.creationTime).toLocaleDateString();
});

// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {

    try {

        await signOut(auth);

        alert("Logged Out Successfully!");

        window.location.href = "login.html";

    } catch (error) {

        alert(error.message);

    }

});