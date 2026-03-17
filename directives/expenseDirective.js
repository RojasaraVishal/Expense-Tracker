app.directive('expenseCard', function() {
    return {
        restrict: 'E', // Restrict to Element
        scope: {
            expense: '=',
            onDelete: '&' // Delegate function execution to the outer scope
        },
        template: `
            <div class="card expense-card-item mb-3 shadow-sm border-0">
                <div class="card-body p-4 d-flex justify-content-between align-items-center">
                    <div>
                        <h4 class="card-title fw-bold mb-1">{{expense.name}}</h4>
                        <p class="card-text mb-0 text-muted">
                            <i class="far fa-calendar-alt me-1"></i> {{expense.date | date:'mediumDate'}}
                        </p>
                        <span class="badge badge-{{expense.category}} mt-2">{{expense.category}}</span>
                    </div>
                    <div class="text-end">
                        <h3 class="text-primary mb-2 fw-bold">{{expense.amount | currency:'&#8377;'}}</h3>
                        <button class="btn btn-outline-danger btn-sm" ng-click="onDelete({id: expense.id})">
                            <i class="fas fa-trash me-1"></i>Delete
                        </button>
                    </div>
                </div>
            </div>
        `
    };
});
