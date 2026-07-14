import { auth, db } from "./firebase-config.js";

import {
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
collection,
addDoc,
query,
where,
getDocs,
updateDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const logoutBtn=document.getElementById("logoutBtn");

logoutBtn.addEventListener("click",async()=>{

await signOut(auth);

window.location.href="login.html";

});

const budgetForm=document.getElementById("budgetForm");

onAuthStateChanged(auth,async(user)=>{

if(!user){

window.location.href="login.html";

return;

}

const budgetInput=document.getElementById("budgetAmount");

const q=query(

collection(db,"budgets"),

where("userId","==",user.uid)

);

const snapshot=await getDocs(q);

if(!snapshot.empty){

const budget=snapshot.docs[0].data();

budgetInput.value=budget.amount;

}

budgetForm.addEventListener("submit",async(e)=>{

e.preventDefault();

const amount=Number(budgetInput.value);

const snapshot=await getDocs(q);

if(snapshot.empty){

await addDoc(collection(db,"budgets"),{

userId:user.uid,

amount:amount

});

}

else{

await updateDoc(doc(db,"budgets",snapshot.docs[0].id),{

amount:amount

});

}

alert("Budget Saved Successfully");

});

});