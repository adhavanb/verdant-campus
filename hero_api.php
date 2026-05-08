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

// GET
if ($method === 'GET') {
    $slug = $_GET['slug'] ?? '';
    if ($slug) {
        $stmt = $conn->prepare("SELECT * FROM hero_sections WHERE page_slug = ?");
        $stmt->bind_param("s", $slug);
        $stmt->execute();
        $res = $stmt->get_result();
        echo json_encode($res->fetch_assoc());
    } else {
        $data = [];
        $res = $conn->query("SELECT * FROM hero_sections ORDER BY page_name ASC");
        if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
        echo json_encode($data);
    }
    exit;
}

// PUT (Update only)
if ($method === 'PUT') {
    $input     = json_decode(file_get_contents("php://input"), true);
    $id        = intval($input['id'] ?? 0);
    $eyebrow   = $input['eyebrow']   ?? '';
    $title     = $input['title']     ?? '';
    $subtitle  = $input['subtitle']  ?? '';
    $image_url = cleanUrl($input['image_url'] ?? '');

    $stmt = $conn->prepare("UPDATE hero_sections SET eyebrow=?, title=?, subtitle=?, image_url=? WHERE id=?");
    $stmt->bind_param("ssssi", $eyebrow, $title, $subtitle, $image_url, $id);
    
    if ($stmt->execute()) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}
?>
