<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { exit; }

$section = $_GET['section'] ?? 'advisory';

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
    $data = [];
    try {
        if ($section === 'all') {
            $advisory = $conn->query("SELECT * FROM governance_advisory ORDER BY sort_order ASC");
            $council  = $conn->query("SELECT * FROM governance_council ORDER BY sort_order ASC");
            $bos      = $conn->query("SELECT * FROM governance_bos ORDER BY sort_order ASC");
            $women    = $conn->query("SELECT * FROM governance_women ORDER BY sort_order ASC");
            $data = [
                'advisory' => [],
                'council'  => [],
                'bos'      => [],
                'women'    => [],
            ];
            if ($advisory) while ($r = $advisory->fetch_assoc()) $data['advisory'][] = $r;
            if ($council)  while ($r = $council->fetch_assoc())  $data['council'][]  = $r;
            if ($bos)      while ($r = $bos->fetch_assoc())      $data['bos'][]      = $r;
            if ($women)    while ($r = $women->fetch_assoc())    $data['women'][]    = $r;
        } else {
            $tableMap = [
                'advisory' => 'governance_advisory',
                'council'  => 'governance_council',
                'bos'      => 'governance_bos',
                'women'    => 'governance_women',
            ];
            $table = $tableMap[$section] ?? 'governance_advisory';
            $res = $conn->query("SELECT * FROM $table ORDER BY sort_order ASC");
            if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
        }
    } catch (Exception $e) {}
    echo json_encode($data);
    exit;
}

if ($method === 'POST' || $method === 'PUT') {
    $input = json_decode(file_get_contents("php://input"), true);
    $sort  = intval($input['sort_order'] ?? 0);

    if ($section === 'advisory') {
        $name     = $input['name'] ?? '';
        $title    = $input['title'] ?? '';
        $desc     = $input['description'] ?? '';
        $photo    = cleanUrl($input['photo_url'] ?? '');
        if ($method === 'POST') {
            $stmt = $conn->prepare("INSERT INTO governance_advisory (name, title, description, photo_url, sort_order) VALUES (?, ?, ?, ?, ?)");
            $stmt->bind_param("ssssi", $name, $title, $desc, $photo, $sort);
        } else {
            $stmt = $conn->prepare("UPDATE governance_advisory SET name=?, title=?, description=?, photo_url=?, sort_order=? WHERE id=?");
            $stmt->bind_param("ssssii", $name, $title, $desc, $photo, $sort, $input['id']);
        }
    } else {
        $tableMap = ['council' => 'governance_council', 'bos' => 'governance_bos', 'women' => 'governance_women'];
        $table = $tableMap[$section] ?? 'governance_council';
        $name = $input['name'] ?? '';
        $designation = $input['designation'] ?? '';
        if ($method === 'POST') {
            $stmt = $conn->prepare("INSERT INTO $table (name, designation, sort_order) VALUES (?, ?, ?)");
            $stmt->bind_param("ssi", $name, $designation, $sort);
        } else {
            $stmt = $conn->prepare("UPDATE $table SET name=?, designation=?, sort_order=? WHERE id=?");
            $stmt->bind_param("ssii", $name, $designation, $sort, $input['id']);
        }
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
    $tableMap = [
        'advisory' => 'governance_advisory',
        'council'  => 'governance_council',
        'bos'      => 'governance_bos',
        'women'    => 'governance_women',
    ];
    $table = $tableMap[$section] ?? 'governance_advisory';
    $conn->query("DELETE FROM $table WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
