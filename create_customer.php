<?php
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
if (!$data || empty($data['name']) || empty($data['email'])) {
    echo json_encode(['success' => false, 'error' => 'Invalid customer data']);
    exit;
}

$file = __DIR__ . '/customers.json';
$customers = file_exists($file) ? json_decode(file_get_contents($file), true) : [];

$data['id'] = count($customers) ? max(array_column($customers, 'id')) + 1 : 1;
$customers[] = $data;

if (file_put_contents($file, json_encode($customers, JSON_PRETTY_PRINT), LOCK_EX) !== false) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Failed to save data']);
}
