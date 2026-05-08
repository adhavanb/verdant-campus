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

// GET: fetch all or by type
if ($method === 'GET') {
    $type = $_GET['type'] ?? 'all';
    $data = [];
    try {
        if ($type === 'all') {
            $res = $conn->query("SELECT * FROM about_persons ORDER BY FIELD(person_type,'founder','chairperson','secretary','principal')");
            if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
        } else {
            $stmt = $conn->prepare("SELECT * FROM about_persons WHERE person_type = ? LIMIT 1");
            $stmt->bind_param("s", $type);
            $stmt->execute();
            $data = $stmt->get_result()->fetch_assoc();
        }
    } catch (Exception $e) {}
    echo json_encode($data);
    exit;
}

// POST / PUT
if ($method === 'POST' || $method === 'PUT') {
    $input       = json_decode(file_get_contents("php://input"), true);
    $type        = $input['person_type'] ?? '';
    $name        = $input['name'] ?? '';
    $role        = $input['role'] ?? '';
    $message     = $input['message'] ?? '';
    $image_url   = cleanUrl($input['image_url'] ?? '');

    if ($method === 'POST') {
        $stmt = $conn->prepare("INSERT INTO about_persons (person_type, name, role, message, image_url) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $type, $name, $role, $message, $image_url);
    } else {
        $id = intval($input['id']);
        $stmt = $conn->prepare("UPDATE about_persons SET name=?, role=?, message=?, image_url=? WHERE id=? AND person_type=?");
        $stmt->bind_param("ssssis", $name, $role, $message, $image_url, $id, $type);
    }

    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id ?: $input['id']]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = intval($_GET['id']);
    $conn->query("DELETE FROM about_persons WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
