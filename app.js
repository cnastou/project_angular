var app = angular.module('CustomerLookupApp', ['ui.bootstrap']);

app.controller('CustomerCtrl', function($http, $timeout, $uibModal) {
  var main = this;
  main.query = '';
  main.loading = false;
  main.customers = [];
  var searchTimer;

  main.loadCustomers = function() {
    main.loading = true;
    $http.get('customer.php')
      .then(function(res) {
        main.customers = Array.isArray(res.data) ? res.data : [];
      })
      .finally(function() { main.loading = false; });
  };

  main.search = function() {
    if (searchTimer) $timeout.cancel(searchTimer);
    searchTimer = $timeout(function() {
      var q = (main.query || '').trim();
      if (!q) {
        main.loadCustomers();
        return;
      }
      main.loading = true;
      $http.get('customer.php?q=' + encodeURIComponent(q))
        .then(function(res) {
          main.customers = Array.isArray(res.data) ? res.data : [];
        })
        .finally(function() { main.loading = false; });
    }, 500);
  };

  main.openCreateModal = function() {
    var modalInstance = $uibModal.open({
      templateUrl: 'customerModal.html',
      controller: 'CustomerModalCtrl',
      controllerAs: 'modal',
      resolve: { customer: function() { return null; } }
    });
    modalInstance.result.then(main.loadCustomers);
  };

  main.openEditModal = function(customer) {
    var modalInstance = $uibModal.open({
      templateUrl: 'customerModal.html',
      controller: 'CustomerModalCtrl',
      controllerAs: 'modal',
      resolve: { customer: function() { return angular.copy(customer); } }
    });
    modalInstance.result.then(main.loadCustomers);
  };

  main.deleteCustomer = function(customer) {
    if (!confirm('Delete this customer?')) return;
    $http.post('delete_customer.php', { id: customer.id })
      .then(main.loadCustomers);
  };

  main.loadCustomers();
});
