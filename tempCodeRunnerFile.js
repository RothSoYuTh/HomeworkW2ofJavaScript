// Declare variables
let balance = 0;
const transactions = [];
const categories = ["Food", "Transport", "Entertainment", "Bills", "Other"];

// Function 1 — Add a transaction with validation and update balance
function addTransaction(amount, type, category) {
    // Validate amount
    if (typeof amount !== "number" || isNaN(amount) || amount <= 0) {
        console.log(`Invalid amount: ${amount}`);
        return;
    }

    // Validate type
    if (type !== "income" && type !== "expense") {
        console.log(`Invalid type: ${type}`);
        return;
    }

    // Validate category
    if (!categories.includes(category)) {
        console.log(`Invalid category: ${category}`);
        return;
    }

    // Create transaction object
    const transaction = { amount, type, category };

    // Add transaction to array
    transactions.push(transaction);

    // Update balance using ternary operator
    type === "income" ? balance += amount : balance -= amount;

    console.log(`Transaction added: ${amount} ${type} in ${category}`);
}

// Function 2 — Calculate total expenses for each category
function getCategorySummary() {
    // Initialize summary object with all categories set to 0
    const summary = {};
    for (const cat of categories) {
        summary[cat] = 0;
    }

    // Add up expenses per category
    for (const t of transactions) {
        if (t.type === "expense") {
            summary[t.category] += t.amount;
        }
    }

    return summary;
}

// Function 3 — Display current balance and expenses by category
function showBudgetStatus() {
    console.log(`\nCurrent Balance: $${balance}`);

    const summary = getCategorySummary();
    console.log("Expenses by category:");
    for (const cat in summary) {
        console.log(`${cat}: $${summary[cat]}`);
    }
}

// Test the budget tracker
function runDemo() {
    // Adding sample transactions
    addTransaction(1000, "income", "Other");
    addTransaction(200, "expense", "Food");
    addTransaction(150, "expense", "Transport");
    addTransaction(300, "expense", "Entertainment");
    addTransaction(100, "expense", "Bills");

    // Invalid cases
    addTransaction("name", "income", "Other");
    addTransaction(500, "income", "not-in");
    addTransaction(150, "pay-pay", "Other");

    // Show final status
    showBudgetStatus();
}

// Run the demo
runDemo();
