class User {
  constructor(firstName, lastName, email, password, balance = 0.0) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.password = password;
    this.balance = balance;
    this.transactions = [];
  }

  addTransaction(type, amount) {
    this.transactions.push({ type, amount });
    updateTransactionHistory(type, amount);
  }
}

const users = [
  new User("Asia", "Haws", "asia.com", "123"),
  new User("KaRanda", "Krompel", "karanda.com", "123"),
  new User("Seth", "Gartz", "seth.com", "cat123"),
];

let loggedInUser = null;

// UI Helper Functions

// Show or hide elements by class name
function toggleVisibility(className, shouldShow) {
  const elements = document.getElementsByClassName(className);
  Array.from(elements).forEach((element) => {
    element.classList.toggle("hidden", !shouldShow);
  });
}

function updateTextContent(className, text) {
  const element = document.querySelector(`.${className}`);
  if (element) element.textContent = text;
}

// Show a greeting to the logged in user
function showGreeting() {
  if (loggedInUser) {
    updateTextContent("user-greeting", `Hello, ${loggedInUser.firstName}!`);
  }
}

//Display the user's current balance
function showBalance() {
  if (loggedInUser) {
    updateTextContent(
    "balance-display", `Your balance is $${loggedInUser.balance.toFixed(2)}`
    );
  }
}

// Authentication Functions

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = users.find(
    (user) => user.email === email && user.password === password
  );

  if (user) {
    loggedInUser = user;
    toggleVisibility("login-section", false);
    toggleVisibility("atm-menu", true);
    toggleVisibility("transaction-history", true);
    showGreeting();
    showBalance();
  } else {
    toggleVisibility("login-error", true);
  }
}


function logout() {
  ["atm-menu", "transaction-history", "receipt-section"].forEach((className) => 
    toggleVisibility(className, false)
  );
  document.querySelector(".transaction-list").innerHTML = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  loggedInUser = null;
  toggleVisibility("login-section", true);
}


// Transaction Functions

// Show deposit or withdraw sections

function toggleTransaction(type) {
  toggleVisibility("deposit-section", type === "deposit");
  toggleVisibility("withdraw-section", type === "withdraw");
}

//Complete a deposit or withdrawal

function completeTransaction(type) {
  const amountInputId = type === "deposit" ? "deposit-amount" : "withdraw-amount";
  const amount = parseFloat(document.getElementById(amountInputId).value);
  const errorClass = `${type}-error`;
  let errorMessage = "";

  if (isNaN(amount) || amount <= 0) {
    errorMessage = "Please enter a valid amount.";

  } else if (type === "withdraw" && amount > loggedInUser.balance) {
    errorMessage = "Insufficient funds."
  }

  if (errorMessage) {
    const errorEl = document.querySelector(`.${errorClass}`);
    errorEl.textContent = errorMessage;
    toggleVisibility(errorClass, true)
    setTimeout(() => toggleVisibility(errorClass, false), 3000);
  } else {
    toggleVisibility(errorClass, false);
    loggedInUser.balance += type === "deposit" ? amount : -amount;
    loggedInUser.addTransaction(type === "deposit" ? "Deposit" : "Withdrawal", amount);
    showBalance();
    document.getElementById(amountInputId).value = "";
    toggleVisibility(`${type}-section`, false);
  }
}



// Update the Transaction History List
function updateTransactionHistory(type, amount) {
  const transactionList = document.querySelector(".transaction-list");
  const transactionItem = document.createElement("li");
  transactionItem.classList.add(type === "Deposit" ? "deposit" : "withdraw");
  transactionItem.textContent = `${type}: $${amount.toFixed(2)}`;
  transactionList.appendChild(transactionItem)


  while (transactionList.children.length > 5) {
    transactionList.removeChild(transactionItem.firstChild);
  }
}