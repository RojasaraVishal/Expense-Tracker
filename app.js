// Define the main application module and its dependencies
var app = angular.module('expenseTrackerApp', ['ngRoute', 'ngAnimate']);

// Configure routes using $routeProvider
app.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'views/home.html',
            controller: 'expenseController'
        })
        .when('/add', {
            templateUrl: 'views/addExpense.html',
            controller: 'expenseController'
        })
        .when('/list', {
            templateUrl: 'views/expenseList.html',
            controller: 'expenseController'
        })
        .when('/stats', {
            templateUrl: 'views/stats.html',
            controller: 'expenseController'
        })
        .otherwise({
            redirectTo: '/'
        });
}]);
