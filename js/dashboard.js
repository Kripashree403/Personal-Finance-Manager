import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
});

// Search & Filter
const searchBox = document.getElementById("searchBox");
const filterType = document.getElementById("filterType");

if (searchBox) searchBox.addEventListener("keyup", filterRows);
if (filterType) filterType.addEventListener("change", filterRows);

let barChart;
let pieChart;

// Authentication
onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    loadDashboard(user.uid);

});

async function loadDashboard(userId) {

    const table = document.getElementById("recentTransactions");

    table.innerHTML = "";

    let income = 0;
    let expense = 0;

    const expenseCategory = {};

    // Load Transactions
    const q = query(
        collection(db, "transactions"),
        where("userId", "==", userId)
    );

    const snapshot = await getDocs(q);

    snapshot.forEach((doc) => {

        const data = doc.data();

        if (data.type === "Income") {

            income += Number(data.amount);

        } else {

            expense += Number(data.amount);

            expenseCategory[data.category] =
                (expenseCategory[data.category] || 0) + Number(data.amount);

        }

        table.innerHTML += `
        <tr>
            <td>${data.date}</td>
            <td>${data.category}</td>
            <td>₹${data.amount}</td>
            <td>${data.type}</td>
        </tr>
        `;

    });

    const balance = income - expense;

    document.getElementById("income").innerHTML = "₹" + income;
    document.getElementById("expense").innerHTML = "₹" + expense;
    document.getElementById("balance").innerHTML = "₹" + balance;
    document.getElementById("saving").innerHTML = "₹" + balance;

    // -----------------------------
    // Budget
    // -----------------------------

    const budgetQuery = query(
        collection(db, "budgets"),
        where("userId", "==", userId)
    );

    const budgetSnapshot = await getDocs(budgetQuery);

    let budget = 0;

    if (!budgetSnapshot.empty) {

        budget = budgetSnapshot.docs[0].data().amount;

    }

    document.getElementById("budget").innerHTML = "₹" + budget;

    const remaining = budget - expense;

    document.getElementById("remaining").innerHTML = "₹" + remaining;

    const progress = budget > 0 ? (expense / budget) * 100 : 0;

    document.getElementById("budgetBar").value = progress;

    createBarChart(income, expense);
    createPieChart(expenseCategory);

}

// Search
function filterRows() {

    const search = searchBox.value.toLowerCase();

    const type = filterType.value;

    const rows = document.querySelectorAll("#recentTransactions tr");

    rows.forEach((row) => {

        const text = row.innerText.toLowerCase();

        const rowType = row.cells[3].innerText;

        const searchMatch = text.includes(search);

        const typeMatch = type === "All" || rowType === type;

        row.style.display = searchMatch && typeMatch ? "" : "none";

    });

}

// Bar Chart
function createBarChart(income, expense) {

    if (barChart) barChart.destroy();

    barChart = new Chart(document.getElementById("barChart"), {

        type: "bar",

        data: {

            labels: ["Income", "Expense"],

            datasets: [{

                label: "Amount",

                data: [income, expense],

                backgroundColor: ["green", "red"]

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}

// Pie Chart
function createPieChart(expenseCategory) {

    if (pieChart) pieChart.destroy();

    pieChart = new Chart(document.getElementById("pieChart"), {

        type: "pie",

        data: {

            labels: Object.keys(expenseCategory),

            datasets: [{

                data: Object.values(expenseCategory),

                backgroundColor: [

                    "#FF6384",
                    "#36A2EB",
                    "#FFCE56",
                    "#4BC0C0",
                    "#9966FF",
                    "#8BC34A",
                    "#FF9F40"

                ]

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}