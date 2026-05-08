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
    // Don't clean external links (http/https to other domains)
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
        $res = $conn->query("SELECT * FROM newsletters ORDER BY year DESC, id DESC");
        if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
    } catch (Exception $e) {}
    echo json_encode($data);
    exit;
}

$input         = json_decode(file_get_contents("php://input"), true);
$title         = $input['title']         ?? '';
$vol           = $input['vol']           ?? '';
$summary       = $input['summary']       ?? '';
$year          = intval($input['year'] ?? date('Y'));
$quarter       = $input['quarter']       ?? '';
$status        = $input['status']        ?? 'Published';
$cover_url     = cleanUrl($input['cover_url']     ?? '');
$pdf_url       = cleanUrl($input['pdf_url']       ?? '');
$external_link = $input['external_link'] ?? '';

if ($method === 'POST') {
    $stmt = $conn->prepare("INSERT INTO newsletters (title, vol, summary, year, quarter, status, cover_url, pdf_url, external_link) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssssss", $title, $vol, $summary, $year, $quarter, $status, $cover_url, $pdf_url, $external_link);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'PUT') {
    $id = intval($input['id'] ?? 0);
    $stmt = $conn->prepare("UPDATE newsletters SET title=?, vol=?, summary=?, year=?, quarter=?, status=?, cover_url=?, pdf_url=?, external_link=? WHERE id=?");
    $stmt->bind_param("sssssssssi", $title, $vol, $summary, $year, $quarter, $status, $cover_url, $pdf_url, $external_link, $id);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = intval($_GET['id']);
    $conn->query("DELETE FROM newsletters WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
