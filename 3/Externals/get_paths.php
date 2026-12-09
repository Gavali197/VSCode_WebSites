<?php
header('Content-Type: application/json');

$pdo = new PDO('mysql:host=127.0.0.1;dbname=test', 'root', '');

// Fetching ONLY one column: dropbox_path
$stmt = $pdo->query('SELECT dropbox_path FROM my_files');
$paths = $stmt->fetchAll(PDO::FETCH_COLUMN); // Returns a simple array of strings

echo json_encode(['paths' => $paths]);