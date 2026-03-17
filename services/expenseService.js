app.service('expenseService', function() {
    // Initial dummy data to populate the views
    var expenses = [
        { id: 1, name: 'Groceries', amount: 1250, category: 'Food', date: new Date() },
        { id: 2, name: 'Electricity Bill', amount: 800, category: 'Bills', date: new Date() },
        { id: 3, name: 'Bus Pass', amount: 400, category: 'Travel', date: new Date() },
        { id: 4, name: 'New Shoes', amount: 2000, category: 'Shopping', date: new Date() }
    ];
    
    var nextId = 5;

    // Get all expenses
    this.getExpenses = function() {
        return expenses;
    };

    // Add a new expense
    this.addExpense = function(expense) {
        expense.id = nextId++;
        // Ensure date is a valid Date object
        if (!(expense.date instanceof Date)) {
            expense.date = new Date(expense.date);
        }
        expenses.push(angular.copy(expense));
    };

    // Delete an expense
    this.deleteExpense = function(id) {
        for (var i = 0; i < expenses.length; i++) {
            if (expenses[i].id === id) {
                expenses.splice(i, 1);
                break;
            }
        }
    };
});
