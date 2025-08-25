
//-- customerTable.js
//-- This file defines an AngularJS directive named 'customerTable'.
//-- This directive returns a Directive Definition Object (DDO) with the following properties:
//-- restrict: 'E' means this directive can only be used as an element/tag
//-- scope: Creates an isolated scope with 3 properties:
//   - customers: Two-way binding (=) for passing customer data
//   - onEdit: Expression binding (&) for edit callback function
//   - onDelete: Expression binding (&) for delete callback function  
// - templateUrl: Points to external template file 'customerTable.html'
app.directive('customerTable', function() {
 // This directive is used to display a table of customers
 // and handle edit/delete actions.
  return {
    restrict: 'E',
    scope: {
      customers: '=',
      onEdit: '&',
      onDelete: '&'
    },
    templateUrl: 'customerTable.html'
  };
});
