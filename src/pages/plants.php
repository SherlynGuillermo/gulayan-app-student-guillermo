<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Database credentials - Update these to match your local setup (XAMPP/WAMP default is root/empty)
$host = 'localhost';
$db   = 'gulayan_db';
$user = 'root';
$pass = '';

try {
    // Establish connection using PDO for security and flexibility
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);

    // Fetch all plants ordered by the most recently planted
    $stmt = $pdo->query("SELECT id, name, variety, estimated_count, date_planted FROM plants ORDER BY date_planted DESC");
    $plants = $stmt->fetchAll();

    // Return JSON response in the format expected by Dashboard.jsx
    echo json_encode([
        "success" => true,
        "data" => $plants
    ]);

} catch (PDOException $e) {
    // Return error message if database connection or query fails
    echo json_encode(["success" => false, "message" => "Database Error: " . $e->getMessage()]);
}