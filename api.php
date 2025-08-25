<?php
header('Content-Type: application/json');

// Allow CORS for testing --> u-tD)z3>bp1Z?iQB
header('Access-Control-Allow-Origin: *');

$customers = json_decode(file_get_contents(__DIR__ . '/customers.json'), true);

// Get search query
$query = isset($_GET['q']) ? strtolower(trim($_GET['q'])) : '';

// If no query, return all
if ($query === '') {
    echo json_encode($customers);
    exit;
}

// Filter customers
$results = array_filter($customers, function($customer) use ($query) {
    return strpos(strtolower($customer['name']), $query) !== false
        || strpos(strtolower($customer['email']), $query) !== false;
});

echo json_encode(array_values($results));
