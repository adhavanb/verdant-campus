<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { exit; }

// Helper to remove localhost/domain from URLs
function cleanUrl($url) {
    if (!$url) return $url;
    $parts = parse_url($url);
    if (isset($parts['path'])) {
        $pos = strpos($parts['path'], '/uploads/');
        if ($pos !== false) return substr($parts['path'], $pos);
        return $parts['path'];
    }
    return $url;
}

if ($method === 'GET') {
    $result = $conn->query("SELECT * FROM publications ORDER BY id DESC");
    $data = [];
    if($result) {
        while($row = $result->fetch_assoc()) { $data[] = $row; }
    }
    echo json_encode($data);
    exit;
}

if ($method === 'POST' || $method === 'PUT') {
    $data = json_decode(file_get_contents("php://input"), true);
    $title = $data['title'];
    $author = $data['author'];
    $type = $data['type'];
    $details = $data['details'];
    $link = cleanUrl($data['link'] ?? '');

    if ($method === 'POST') {
        $stmt = $conn->prepare("INSERT INTO publications (title, author, type, details, link) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $title, $author, $type, $details, $link);
    } else {
        $stmt = $conn->prepare("UPDATE publications SET title=?, author=?, type=?, details=?, link=? WHERE id=?");
        $stmt->bind_param("sssssi", $title, $author, $type, $details, $link, $data['id']);
    }
    
    if($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id ?? $data['id']]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = $_GET['id'];
    $conn->query("DELETE FROM publications WHERE id = $id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
