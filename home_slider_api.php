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
    $res = $conn->query("SELECT * FROM home_slides ORDER BY sort_order ASC, id DESC");
    if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
    echo json_encode($data);
    exit;
}

$input = json_decode(file_get_contents("php://input"), true);

if ($method === 'POST') {
    $eyebrow   = $input['eyebrow']   ?? '';
    $title     = $input['title']     ?? '';
    $highlight = $input['highlight'] ?? '';
    $subtitle  = $input['subtitle']  ?? '';
    $image_url = cleanUrl($input['image_url'] ?? '');
    $sort      = intval($input['sort_order'] ?? 0);

    $stmt = $conn->prepare("INSERT INTO home_slides (eyebrow, title, highlight, subtitle, image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssi", $eyebrow, $title, $highlight, $subtitle, $image_url, $sort);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'PUT') {
    $id        = intval($input['id'] ?? 0);
    $eyebrow   = $input['eyebrow']   ?? '';
    $title     = $input['title']     ?? '';
    $highlight = $input['highlight'] ?? '';
    $subtitle  = $input['subtitle']  ?? '';
    $image_url = cleanUrl($input['image_url'] ?? '');
    $sort      = intval($input['sort_order'] ?? 0);

    $stmt = $conn->prepare("UPDATE home_slides SET eyebrow=?, title=?, highlight=?, subtitle=?, image_url=?, sort_order=? WHERE id=?");
    $stmt->bind_param("sssssii", $eyebrow, $title, $highlight, $subtitle, $image_url, $sort, $id);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = intval($_GET['id']);
    $conn->query("DELETE FROM home_slides WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
