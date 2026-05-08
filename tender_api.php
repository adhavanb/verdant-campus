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
    if (preg_match('#^https?://#', $url) && strpos($url, 'localhost') === false) return $url;
    $parts = parse_url($url);
    if (isset($parts['path'])) {
        $pos = strpos($parts['path'], '/uploads/');
        if ($pos !== false) return substr($parts['path'], $pos);
        return $parts['path'];
    }
    return $url;
}

if ($method === 'GET') {
    $data = [];
    try {
        $res = $conn->query("SELECT * FROM tenders ORDER BY id DESC");
        if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
    } catch (Exception $e) {}
    echo json_encode($data);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);

if ($method === 'POST') {
    $ref          = $input['ref']          ?? '';
    $title        = $input['title']        ?? '';
    $description  = $input['description']  ?? '';
    $opening_date = $input['opening_date'] ?? '';
    $closing_date = $input['closing_date'] ?? '';
    $status       = $input['status']       ?? 'Open';
    $file_url     = cleanUrl($input['file_url'] ?? '');

    $stmt = $conn->prepare("INSERT INTO tenders (ref, title, description, opening_date, closing_date, status, file_url) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $ref, $title, $description, $opening_date, $closing_date, $status, $file_url);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'PUT') {
    $id           = intval($input['id'] ?? 0);
    $ref          = $input['ref']          ?? '';
    $title        = $input['title']        ?? '';
    $description  = $input['description']  ?? '';
    $opening_date = $input['opening_date'] ?? '';
    $closing_date = $input['closing_date'] ?? '';
    $status       = $input['status']       ?? 'Open';
    $file_url     = cleanUrl($input['file_url'] ?? '');

    $stmt = $conn->prepare("UPDATE tenders SET ref=?, title=?, description=?, opening_date=?, closing_date=?, status=?, file_url=? WHERE id=?");
    $stmt->bind_param("sssssssi", $ref, $title, $description, $opening_date, $closing_date, $status, $file_url, $id);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = intval($_GET['id']);
    $conn->query("DELETE FROM tenders WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
