app.controller('CustomerModalCtrl', function($scope, $http, $uibModalInstance, customer) {
  var modal = this;
  modal.isEditing = !!customer;
  modal.customer = customer ? angular.copy(customer) : {
    id: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    address: ''
  };

  function isValidCustomer(data) {
    return typeof data.name === 'string' && data.name.trim() !== '' &&
           typeof data.email === 'string' &&
           typeof data.phone === 'string' &&
           typeof data.company === 'string' &&
           typeof data.address === 'string';
  }

  modal.save = function() {
    if (!isValidCustomer(modal.customer)) {
      alert('Please fill out all required fields correctly.');
      return;
    }
    var url = modal.isEditing ? 'update_customer.php' : 'create_customer.php';
    var payload = {
      id: modal.customer.id,
      name: modal.customer.name,
      email: modal.customer.email,
      phone: modal.customer.phone,
      company: modal.customer.company,
      address: modal.customer.address
    };
    $http.post(url, payload).then(function() {
      $uibModalInstance.close();
    });
  };

  modal.onEdit = function(customer) {
    if (!isValidCustomer(customer)) {
      alert('Invalid customer data.');
      return;
    }
    modal.customer = angular.copy(customer);
    modal.isEditing = true;
  };

  modal.onDelete = function(customer) {
    if (!confirm('Delete this customer?')) return;
    $http.post('delete_customer.php', { id: customer.id }).then(function() {
      $uibModalInstance.close();
    });
  };

  modal.cancel = function() {
    $uibModalInstance.dismiss('cancel');
    $uibModalInstance.close();
  };

});