<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { exit; }

if ($method === 'GET') {
    $res = $conn->query("SELECT * FROM footer_settings WHERE id = 1");
    if ($res && $res->num_rows > 0) {
        echo json_encode($res->fetch_assoc());
    } else {
        echo json_encode([]);
    }
    exit;
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    
    $a1 = $input['address_line1'] ?? '';
    $a2 = $input['address_line2'] ?? '';
    $a3 = $input['address_line3'] ?? '';
    $p1 = $input['phone1'] ?? '';
    $p2 = $input['phone2'] ?? '';
    $e1 = $input['email1'] ?? '';
    $e2 = $input['email2'] ?? '';
    $fb = $input['facebook_url'] ?? '';
    $ig = $input['instagram_url'] ?? '';
    $yt = $input['youtube_url'] ?? '';
    $tw = $input['twitter_url'] ?? '';

    $stmt = $conn->prepare("UPDATE footer_settings SET address_line1=?, address_line2=?, address_line3=?, phone1=?, phone2=?, email1=?, email2=?, facebook_url=?, instagram_url=?, youtube_url=?, twitter_url=? WHERE id=1");
    $stmt->bind_param("sssssssssss", $a1, $a2, $a3, $p1, $p2, $e1, $e2, $fb, $ig, $yt, $tw);
    
    if ($stmt->execute()) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}
?>
