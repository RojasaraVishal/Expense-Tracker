app.controller('expenseController', ['$scope', 'expenseService', '$location', function($scope, expenseService, $location) {
    
    // Core Data
    $scope.expenses = expenseService.getExpenses();
    $scope.categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];
    $scope.newExpense = {};
    
    // View Filters & Sorting
    $scope.searchText = '';
    $scope.sortColumn = 'date';
    $scope.reverseSort = true;

    // Home Page & Global Logic
    $scope.getTotalExpenses = function() {
        var total = 0;
        for (var i = 0; i < $scope.expenses.length; i++) {
            total += $scope.expenses[i].amount;
        }
        return total;
    };

    // Add Expense Logic
    $scope.addExpense = function() {
        // Double check form validity
        if ($scope.expenseForm.$valid) {
            expenseService.addExpense($scope.newExpense);
            
            // Reset form state
            $scope.newExpense = {}; 
            if ($scope.expenseForm) {
                $scope.expenseForm.$setPristine();
                $scope.expenseForm.$setUntouched();
            }
            // Navigate back to list
            $location.path('/list');
        }
    };

    // Expense List Logic
    $scope.deleteExpense = function(id) {
        // Confirmation before deleting
        if (confirm('Are you sure you want to delete this expense?')) {
            expenseService.deleteExpense(id);
        }
    };

    $scope.sortBy = function(column) {
        $scope.reverseSort = ($scope.sortColumn === column) ? !$scope.reverseSort : false;
        $scope.sortColumn = column;
    };
    
    // Statistics Logic
    $scope.getTotalCount = function() {
        return $scope.expenses.length;
    };
    
    $scope.getHighestExpense = function() {
        if ($scope.expenses.length === 0) return { name: 'N/A', amount: 0 };
        var max = $scope.expenses[0];
        for (var i = 1; i < $scope.expenses.length; i++) {
            if ($scope.expenses[i].amount > max.amount) {
                max = $scope.expenses[i];
            }
        }
        return max;
    };
    
    $scope.getCategorySummary = function() {
        var summary = {};
        // Initialize summary objects with zero
        for (var i = 0; i < $scope.categories.length; i++) {
            summary[$scope.categories[i]] = 0;
        }
        
        // Accumulate totals
        for (var j = 0; j < $scope.expenses.length; j++) {
            var cat = $scope.expenses[j].category;
            if (summary[cat] !== undefined) {
                summary[cat] += $scope.expenses[j].amount;
            } else {
                summary[cat] = $scope.expenses[j].amount;
            }
        }
        return summary;
    };
}]);
