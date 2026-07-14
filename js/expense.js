import { auth, db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    query,
    where,
    getDocs,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    onAuthStateChanged,
      signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    // User is logged in
});

const expenseForm = document.getElementById("expenseForm");

let editMode = false;
let editId = "";

// =======================
// Load Expenses
// =======================

async function loadExpense(userId) {

    const table = document.getElementById("expenseTable");
    table.innerHTML = "";

    try {

        const q = query(
            collection(db, "transactions"),
            where("userId", "==", userId),
            where("type", "==", "Expense")
        );

        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((document) => {

            const data = document.data();

            table.innerHTML += `
                <tr>
                    <td>${data.category}</td>
                    <td>₹${data.amount}</td>
                    <td>${data.date}</td>
                    <td>${data.description}</td>
                    <td>
                        <button class="editBtn" data-id="${document.id}">
                            Edit
                        </button>

                        <button class="deleteBtn" data-id="${document.id}">
                            Delete
                        </button>
                    </td>
                </tr>
            `;

        });

        // Edit Button
        document.querySelectorAll(".editBtn").forEach((button) => {

            button.addEventListener("click", () => {

                editMode = true;
                editId = button.dataset.id;

                const row = button.parentElement.parentElement;

                document.getElementById("category").value = row.cells[0].innerText;
                document.getElementById("amount").value = row.cells[1].innerText.replace("₹", "");
                document.getElementById("date").value = row.cells[2].innerText;
                document.getElementById("description").value = row.cells[3].innerText;

                document.querySelector(".save-btn").innerText = "Update Expense";

            });

        });

        // Delete Button
        document.querySelectorAll(".deleteBtn").forEach((button) => {

            button.addEventListener("click", () => {

                deleteExpense(button.dataset.id, userId);

            });

        });

    } catch (error) {

        console.log(error);

    }

}

// =======================
// Delete Expense
// =======================

async function deleteExpense(id, userId) {

    if (!confirm("Delete this expense?")) return;

    try {

        await deleteDoc(doc(db, "transactions", id));

        alert("Expense Deleted Successfully!");

        loadExpense(userId);

    } catch (error) {

        alert(error.message);

    }

}

// =======================
// Login Check
// =======================

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    loadExpense(user.uid);

    expenseForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const category = document.getElementById("category").value;
        const amount = Number(document.getElementById("amount").value);
        const date = document.getElementById("date").value;
        const description = document.getElementById("description").value;

        try {

            if (editMode) {

                await updateDoc(doc(db, "transactions", editId), {

                    category,
                    amount,
                    date,
                    description

                });

                alert("Expense Updated Successfully!");

                editMode = false;
                editId = "";

                document.querySelector(".save-btn").innerText = "Save Expense";

            } else {

                await addDoc(collection(db, "transactions"), {

                    userId: user.uid,
                    type: "Expense",
                    category,
                    amount,
                    date,
                    description,
                    createdAt: serverTimestamp()

                });

                alert("Expense Added Successfully!");

            }

            expenseForm.reset();

            loadExpense(user.uid);

        } catch (error) {

            alert(error.message);

        }

    });

});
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