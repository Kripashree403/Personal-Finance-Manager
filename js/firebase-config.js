import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCRhKz2Vom4hJ0Bk-srdYbbmKDfXKClQzQ",
  authDomain: "finance-manager-e09e0.firebaseapp.com",
  projectId: "finance-manager-e09e0",
  storageBucket: "finance-manager-e09e0.firebasestorage.app",
  messagingSenderId: "508821113757",
  appId: "1:508821113757:web:d321ef63d845772761fd74"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);