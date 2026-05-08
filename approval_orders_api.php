<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { exit; }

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
    $result = $conn->query("SELECT * FROM approval_orders ORDER BY sort_order ASC, id ASC");
    $data = [];
    if ($result) while ($row = $result->fetch_assoc()) { $data[] = $row; }
    echo json_encode($data);
    exit;
}

if ($method === 'POST' || $method === 'PUT') {
    $data = json_decode(file_get_contents("php://input"), true);
    $tag      = $data['tag'] ?? '';
    $title    = $data['title'] ?? '';
    $subtitle = $data['subtitle'] ?? '';
    $file_url = cleanUrl($data['file_url'] ?? '');
    $sort     = intval($data['sort_order'] ?? 0);

    if ($method === 'POST') {
        $stmt = $conn->prepare("INSERT INTO approval_orders (tag, title, subtitle, file_url, sort_order) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssi", $tag, $title, $subtitle, $file_url, $sort);
    } else {
        $stmt = $conn->prepare("UPDATE approval_orders SET tag=?, title=?, subtitle=?, file_url=?, sort_order=? WHERE id=?");
        $stmt->bind_param("ssssii", $tag, $title, $subtitle, $file_url, $sort, $data['id']);
    }

    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id ?: $data['id']]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = intval($_GET['id']);
    $conn->query("DELETE FROM approval_orders WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
