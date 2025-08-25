<?php
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
$file = __DIR__ . '/customers.json';
$customers = file_exists($file) ? json_decode(file_get_contents($file), true) : [];

foreach ($customers as &$c) {
    if ($c['id'] == $data['id']) {
        $c = $data;
        break;
    }
}
file_put_contents($file, json_encode($customers, JSON_PRETTY_PRINT));
echo json_encode(['success' => true]);
