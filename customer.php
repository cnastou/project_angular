<?php
header('Content-Type: application/json');

$file = __DIR__ . '/customers.json';
if (!file_exists($file)) {
    echo json_encode([]);
    exit;
}

$customers = json_decode(file_get_contents($file), true);
if (!is_array($customers)) {
    echo json_encode([]);
    exit;
}

$query = isset($_GET['q']) ? trim($_GET['q']) : '';
if ($query !== '') {
    $customers = array_values(array_filter($customers, function ($c) use ($query) {
        foreach (['name', 'email', 'phone', 'company', 'address'] as $field) {
            if (isset($c[$field]) && stripos($c[$field], $query) !== false) {
                return true;
            }
        }
        return false;
    }));
}

echo json_encode($customers);
