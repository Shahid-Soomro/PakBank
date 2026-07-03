/* ===========================================
   PAKBANK DASHBOARD
   SCRIPT.JS
   PART 1
=========================================== */

/* ===========================
   SELECT ELEMENTS
=========================== */

const body = document.body;

const themeBtn = document.getElementById("themeBtn");
const menuToggle = document.getElementById("menuToggle");

const addBtn = document.getElementById("addBtn");

const searchInput = document.getElementById("searchInput");

const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionTable = document.getElementById("transactionTable");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const savingEl = document.getElementById("saving");

const toggleCardBtn = document.getElementById("toggleCardNumber");
const cardNumber = document.getElementById("cardNumber");

const sidebar = document.querySelector(".sidebar");

/* ===========================
   LOCAL STORAGE KEYS
=========================== */

const STORAGE_KEY = "pakbank_transactions";
const THEME_KEY = "pakbank_theme";

/* ===========================
   GLOBAL VARIABLES
=========================== */

let transactions = [];

let realCardNumber = "4587 9632 6674 4589";

let hiddenCardNumber = "**** **** **** 4589";

let cardVisible = false;

/* ===========================
   LOAD THEME
=========================== */

window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme === "dark") {

        body.classList.add("dark-mode");

        themeBtn.innerHTML =
            `<i class="fa-solid fa-sun"></i>`;

    } else {

        body.classList.remove("dark-mode");

        themeBtn.innerHTML =
            `<i class="fa-solid fa-moon"></i>`;
    }

});

/* ===========================
   THEME TOGGLE
=========================== */

themeBtn.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {

        localStorage.setItem(THEME_KEY, "dark");

        themeBtn.innerHTML =
            `<i class="fa-solid fa-sun"></i>`;

    } else {

        localStorage.setItem(THEME_KEY, "light");

        themeBtn.innerHTML =
            `<i class="fa-solid fa-moon"></i>`;
    }

});

/* ===========================
   SIDEBAR MENU TOGGLE
=========================== */

menuToggle.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

/* ===========================
   CARD NUMBER SHOW / HIDE
=========================== */

toggleCardBtn.addEventListener("click", () => {

    cardVisible = !cardVisible;

    if (cardVisible) {

        cardNumber.innerHTML = `
            ${realCardNumber}
            <button id="toggleCardNumber" class="view-card-btn">
                <i class="fas fa-eye-slash"></i>
                Hide Card Number
            </button>
        `;

    } else {

        cardNumber.innerHTML = `
            ${hiddenCardNumber}
            <button id="toggleCardNumber" class="view-card-btn">
                <i class="fas fa-eye"></i>
                View Card Number
            </button>
        `;
    }

    document
        .getElementById("toggleCardNumber")
        .addEventListener("click", arguments.callee);

});

/* ===========================
   LOAD TRANSACTIONS
=========================== */

function loadTransactions() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {

        transactions = JSON.parse(savedData);

    } else {

        transactions = [];

    }

}

/* ===========================
   SAVE TRANSACTIONS
=========================== */

function saveTransactions() {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(transactions)

    );

}

/* ===========================
   FORMAT DATE
=========================== */

function getCurrentDate() {

    const today = new Date();

    return today.toLocaleDateString("en-GB", {

        day: "2-digit",
        month: "short",
        year: "numeric"

    });

}

/* ===========================
   RANDOM STATUS
=========================== */

function randomStatus() {

    const status = [

        "Completed",

        "Pending",

        "Failed"

    ];

    return status[Math.floor(Math.random() * status.length)];

}

/* ===========================================
   PART 2
   ADD TRANSACTION + TABLE RENDER
=========================================== */

/* ===========================
   ADD NEW TRANSACTION
=========================== */

addBtn.addEventListener("click", addTransaction);

function addTransaction() {

    const name = nameInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    // Validation
    if (name === "") {

        alert("Please enter transaction name.");

        nameInput.focus();

        return;

    }

    if (amount === "" || amount <= 0 || isNaN(amount)) {

        alert("Please enter valid amount.");

        amountInput.focus();

        return;

    }

    const transaction = {

        id: Date.now(),

        name: name,

        amount: amount,

        type: type,

        date: getCurrentDate(),

        status: randomStatus()

    };

    transactions.unshift(transaction);

    saveTransactions();

    renderTransactions();

    updateSummary();

    clearForm();

}

/* ===========================
   CLEAR FORM
=========================== */

function clearForm() {

    nameInput.value = "";

    amountInput.value = "";

    typeInput.value = "income";

}

/* ===========================
   RENDER TABLE
=========================== */

function renderTransactions(list = transactions) {

    transactionTable.innerHTML = "";

    if (list.length === 0) {

        transactionTable.innerHTML = `

        <tr>

            <td colspan="5" style="text-align:center;padding:30px;font-weight:600;">

                No Transactions Found

            </td>

        </tr>

        `;

        return;

    }

    list.forEach((item) => {

        const amountClass =
            item.type === "income"
                ? "amount-income"
                : "amount-expense";

        const amountSign =
            item.type === "income"
                ? "+"
                : "-";

        let statusClass = "";

        if (item.status === "Completed") {

            statusClass = "status-success";

        }

        else if (item.status === "Pending") {

            statusClass = "status-pending";

        }

        else {

            statusClass = "status-failed";

        }

        transactionTable.innerHTML += `

        <tr>

            <td>${item.name}</td>

            <td>${item.date}</td>

            <td class="${amountClass}">
                ${amountSign}$${item.amount.toLocaleString()}
            </td>

            <td class="${statusClass}">
                ${item.status}
            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${item.id})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

/* ===========================
   LOAD PAGE
=========================== */

loadTransactions();

renderTransactions();

/* ===========================================
   PAKBANK DASHBOARD
   SCRIPT.JS
   PART 3
=========================================== */

/* ===========================
   DELETE TRANSACTION
=========================== */

function deleteTransaction(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    transactions = transactions.filter(item => item.id !== id);

    saveTransactions();

    renderTransactions();

    updateSummary();

}

/* ===========================
   UPDATE DASHBOARD SUMMARY
=========================== */

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            income += transaction.amount;

        } else {

            expense += transaction.amount;

        }

    });

    const balance = income - expense;

    const saving = balance;

    balanceEl.textContent =
        "$" + balance.toLocaleString();

    incomeEl.textContent =
        "$" + income.toLocaleString();

    expenseEl.textContent =
        "$" + expense.toLocaleString();

    savingEl.textContent =
        "$" + saving.toLocaleString();

}

/* ===========================
   SEARCH TRANSACTIONS
=========================== */

searchInput.addEventListener("keyup", function () {

    const value = this.value
        .toLowerCase()
        .trim();

    const filtered = transactions.filter(transaction => {

        return (

            transaction.name
            .toLowerCase()
            .includes(value)

        );

    });

    renderTransactions(filtered);

});

/* ===========================
   ENTER KEY SUPPORT
=========================== */

nameInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        amountInput.focus();

    }

});

amountInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTransaction();

    }

});

/* ===========================
   SAMPLE DATA
=========================== */

function createSampleData() {

    if (transactions.length > 0) return;

    transactions = [

        {

            id: Date.now() + 1,

            name: "Salary",

            amount: 4200,

            type: "income",

            date: getCurrentDate(),

            status: "Completed"

        },

        {

            id: Date.now() + 2,

            name: "Electric Bill",

            amount: 450,

            type: "expense",

            date: getCurrentDate(),

            status: "Completed"

        },

        {

            id: Date.now() + 3,

            name: "Shopping",

            amount: 280,

            type: "expense",

            date: getCurrentDate(),

            status: "Pending"

        },

        {

            id: Date.now() + 4,

            name: "Freelance Project",

            amount: 1500,

            type: "income",

            date: getCurrentDate(),

            status: "Completed"

        }

    ];

    saveTransactions();

}

/* ===========================
   AUTO REFRESH SUMMARY
=========================== */

function refreshDashboard() {

    renderTransactions();

    updateSummary();

}

/* ===========================================
   PAKBANK DASHBOARD
   SCRIPT.JS
   PART 4
=========================================== */

/* ===========================
   CARD NUMBER TOGGLE
   (Professional Version)
=========================== */

function updateCardView() {

    cardNumber.innerHTML = `
        ${cardVisible ? realCardNumber : hiddenCardNumber}

        <button id="toggleCardNumber" class="view-card-btn">
            <i class="fas ${cardVisible ? "fa-eye-slash" : "fa-eye"}"></i>
            ${cardVisible ? "Hide Card Number" : "View Card Number"}
        </button>
    `;

    document
        .getElementById("toggleCardNumber")
        .addEventListener("click", () => {

            cardVisible = !cardVisible;

            updateCardView();

        });

}

/* ===========================
   SHOW NOTIFICATION
=========================== */

function showMessage(message) {

    const toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#2563eb";
    toast.style.color = "#fff";
    toast.style.padding = "15px 20px";
    toast.style.borderRadius = "10px";
    toast.style.fontWeight = "600";
    toast.style.boxShadow = "0 10px 20px rgba(0,0,0,.2)";
    toast.style.zIndex = "9999";

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 2500);

}

/* ===========================
   SAVE BUTTON FEEDBACK
=========================== */

addBtn.addEventListener("click", () => {

    if (

        nameInput.value.trim() !== "" &&

        amountInput.value.trim() !== ""

    ) {

        setTimeout(() => {

            showMessage("Transaction Added Successfully");

        }, 100);

    }

});

/* ===========================
   LOAD PROJECT
=========================== */

function initializeProject() {

    loadTransactions();

    createSampleData();

    refreshDashboard();

    updateCardView();

}

initializeProject();

/* ===========================
   WINDOW EVENTS
=========================== */

window.addEventListener("storage", () => {

    loadTransactions();

    refreshDashboard();

});

/* ===========================
   CONSOLE MESSAGE
=========================== */

console.log(
"%cPakBank Dashboard Loaded Successfully",
"color:#2563eb;font-size:18px;font-weight:bold;"
);

console.log(
"%cDeveloped by Shahid Soomro",
"color:#16a34a;font-size:14px;"
);

/* ===========================================
   END OF SCRIPT
=========================================== */