// import { auth, db } from "./firebase-config.js";

// import {
//     onAuthStateChanged,
//     signOut
// } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// import {
//     collection,
//     query,
//     where,
//     getDocs
// } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Logout
// const logoutBtn = document.getElementById("logoutBtn");

// logoutBtn.addEventListener("click", async () => {
//     try {
//         await signOut(auth);
//         alert("Logged Out Successfully!");
//         window.location.href = "login.html";
//     } catch (error) {
//         alert(error.message);
//     }
// });

// let barChart;
// let pieChart;

// Check Login
// onAuthStateChanged(auth, (user) => {

//     if (!user) {
//         window.location.href = "login.html";
//         return;
//     }

//     loadReport(user.uid);

// });

// async function loadReport(userId) {

//     const table = document.getElementById("historyTable");
//     table.innerHTML = "";

//     let totalIncome = 0;
//     let totalExpense = 0;

//     const expenseCategory = {};

//     const q = query(
//         collection(db, "transactions"),
//         where("userId", "==", userId)
//     );

//     const snapshot = await getDocs(q);

//     snapshot.forEach((doc) => {

//         const data = doc.data();

//         if (data.type === "Income") {

//             totalIncome += Number(data.amount);

//         } else {

//             totalExpense += Number(data.amount);

//             if (expenseCategory[data.category]) {

//                 expenseCategory[data.category] += Number(data.amount);

//             } else {

//                 expenseCategory[data.category] = Number(data.amount);

//             }
//         }

//         table.innerHTML += `
//             <tr>
//                 <td>${data.date}</td>
//                 <td>${data.category}</td>
//                 <td>${data.type}</td>
//                 <td>₹${data.amount}</td>
//             </tr>
//         `;

//     });

//     const balance = totalIncome - totalExpense;

//     document.getElementById("income").innerHTML = "₹" + totalIncome;
//     document.getElementById("expense").innerHTML = "₹" + totalExpense;
//     document.getElementById("balance").innerHTML = "₹" + balance;
//     document.getElementById("saving").innerHTML = "₹" + balance;

//     drawBarChart(totalIncome, totalExpense);
//     drawPieChart(expenseCategory);

// }

// Income vs Expense Chart

// function drawBarChart(income, expense) {

//     const ctx = document.getElementById("barChart");

//     if (barChart) barChart.destroy();

//     barChart = new Chart(ctx, {

//         type: "bar",

//         data: {

//             labels: ["Income", "Expense"],

//             datasets: [{
//                 label: "Amount",
//                 data: [income, expense],
//                 backgroundColor: [
//                     "#4CAF50",
//                     "#F44336"
//                 ]
//             }]
//         },

//         options: {

//             responsive: true,
//             maintainAspectRatio: false

//         }

//     });

// }

// Expense Category Pie Chart

// function drawPieChart(expenseCategory) {

//     const ctx = document.getElementById("pieChart");

//     if (pieChart) pieChart.destroy();

//     pieChart = new Chart(ctx, {

//         type: "pie",

//         data: {

//             labels: Object.keys(expenseCategory),

//             datasets: [{

//                 data: Object.values(expenseCategory),

//                 backgroundColor: [
//                     "#FF6384",
//                     "#36A2EB",
//                     "#FFCE56",
//                     "#4BC0C0",
//                     "#9966FF",
//                     "#FF9F40",
//                     "#8BC34A",
//                     "#E91E63"
//                 ]

//             }]

//         },

//         options: {

//             responsive: true,
//             maintainAspectRatio: false

//         }

//     });

// }