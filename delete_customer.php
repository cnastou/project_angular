<?php
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
$file = __DIR__ . '/customers.json';
$customers = file_exists($file) ? json_decode(file_get_contents($file), true) : [];

$customers = array_values(array_filter($customers, function($c) use ($data) {
    return $c['id'] != $data['id'];
}));

file_put_contents($file, json_encode($customers, JSON_PRETTY_PRINT));
echo json_encode(['success' => true]);
