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

const incomeForm = document.getElementById("incomeForm");

let editMode = false;
let editId = "";

// =======================
// Load Income
// =======================
async function loadIncome(userId) {

    const table = document.getElementById("incomeTable");
    table.innerHTML = "";

    try {

        const q = query(
            collection(db, "transactions"),
            where("userId", "==", userId),
            where("type", "==", "Income")
        );

        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((document) => {

            const data = document.data();

            table.innerHTML += `
                <tr>
                    <td>${data.category}</td>
                    <td>${data.amount}</td>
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
                document.getElementById("amount").value = row.cells[1].innerText;
                document.getElementById("date").value = row.cells[2].innerText;
                document.getElementById("description").value = row.cells[3].innerText;

                document.querySelector(".save-btn").innerText = "Update Income";

            });

        });

        // Delete Button
        document.querySelectorAll(".deleteBtn").forEach((button) => {

            button.addEventListener("click", () => {

                deleteIncome(button.dataset.id, userId);

            });

        });

    } catch (error) {

        console.log(error);

    }

}

// =======================
// Delete Income
// =======================
async function deleteIncome(id, userId) {

    const confirmDelete = confirm("Delete this income?");

    if (!confirmDelete) return;

    try {

        await deleteDoc(doc(db, "transactions", id));

        alert("Income Deleted Successfully!");

        loadIncome(userId);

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

    loadIncome(user.uid);

    incomeForm.addEventListener("submit", async (e) => {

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

                alert("Income Updated Successfully!");

                editMode = false;
                editId = "";

                document.querySelector(".save-btn").innerText = "Save Income";

            } else {

                await addDoc(collection(db, "transactions"), {

                    userId: user.uid,
                    type: "Income",
                    category,
                    amount,
                    date,
                    description,
                    createdAt: serverTimestamp()

                });

                alert("Income Added Successfully!");

            }

            incomeForm.reset();

            loadIncome(user.uid);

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