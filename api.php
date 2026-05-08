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
    $res = $conn->query("SELECT * FROM faculty ORDER BY name ASC");
    $data = [];
    if($res) while($r = $res->fetch_assoc()) { $data[] = $r; }
    echo json_encode($data);
    exit;
}

if ($method === 'POST' || $method === 'PUT') {
    $data = json_decode(file_get_contents("php://input"), true);
    $photo = cleanUrl($data['photo_url'] ?? '');
    
    if ($method == 'POST') {
        $stmt = $conn->prepare("INSERT INTO faculty (name, designation, department, college, qualification, additional_quals, specialization, experience, students_guided, books_chapters, research_articles, course_manuals, varieties_tech, awards, responsibilities, workshops_organized, workshops_attended, memberships, others, photo_url, slug) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $slug = strtolower(str_replace(' ', '-', $data['name']));
        $stmt->bind_param("sssssssssssssssssssss", $data['name'], $data['designation'], $data['department'], $data['college'], $data['qualification'], $data['additional_quals'], $data['specialization'], $data['experience'], $data['students_guided'], $data['books_chapters'], $data['research_articles'], $data['course_manuals'], $data['varieties_tech'], $data['awards'], $data['responsibilities'], $data['workshops_organized'], $data['workshops_attended'], $data['memberships'], $data['others'], $photo, $slug);
    } else {
        $stmt = $conn->prepare("UPDATE faculty SET name=?, designation=?, department=?, college=?, qualification=?, additional_quals=?, specialization=?, experience=?, students_guided=?, books_chapters=?, research_articles=?, course_manuals=?, varieties_tech=?, awards=?, responsibilities=?, workshops_organized=?, workshops_attended=?, memberships=?, others=?, photo_url=? WHERE id=?");
        $stmt->bind_param("ssssssssssssssssssssi", $data['name'], $data['designation'], $data['department'], $data['college'], $data['qualification'], $data['additional_quals'], $data['specialization'], $data['experience'], $data['students_guided'], $data['books_chapters'], $data['research_articles'], $data['course_manuals'], $data['varieties_tech'], $data['awards'], $data['responsibilities'], $data['workshops_organized'], $data['workshops_attended'], $data['memberships'], $data['others'], $photo, $data['id']);
    }
    
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id]);
    } else {
        echo json_encode(["status" => "error", "message" => $conn->error]);
    }
    exit;
}

if ($method === 'DELETE') {
    $id = $_GET['id'];
    $conn->query("DELETE FROM faculty WHERE id=$id");
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
