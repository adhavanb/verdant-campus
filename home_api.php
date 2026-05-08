<?php
ob_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { exit; }

$action = $_GET['action'] ?? '';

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

$res = [
    "welcome" => null,
    "news" => [],
    "infra" => [],
    "career" => [],
    "depts" => [],
    "notice" => null,
    "about" => null
];

if ($method === 'GET') {
    try {
        $welcome = $conn->query("SELECT * FROM home_welcome LIMIT 1");
        if($welcome) $res['welcome'] = $welcome->fetch_assoc();
        
        $news = $conn->query("SELECT * FROM news ORDER BY id DESC");
        if($news) while($r = $news->fetch_assoc()) { $res['news'][] = $r; }
        
        $infra = $conn->query("SELECT * FROM infrastructure");
        if($infra) while($r = $infra->fetch_assoc()) { $res['infra'][] = $r; }
        
        $career = $conn->query("SELECT * FROM career_scope");
        if($career) while($r = $career->fetch_assoc()) { $res['career'][] = $r; }
        
        $depts = $conn->query("SELECT * FROM departments ORDER BY name ASC");
        if($depts) while($r = $depts->fetch_assoc()) { $res['depts'][] = $r; }

        $notice = $conn->query("SELECT * FROM site_notifications LIMIT 1");
        if($notice) $res['notice'] = $notice->fetch_assoc();

        $about = $conn->query("SELECT * FROM site_about LIMIT 1");
        if($about) $res['about'] = $about->fetch_assoc();
    } catch (Exception $e) {}
    
    ob_clean();
    echo json_encode($res);
    exit;
}

if ($method === 'POST' || $method === 'PUT') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if ($action == 'welcome') {
        $img1 = cleanUrl($data['image_url']);
        $img2 = cleanUrl($data['image_url2']);
        $img3 = cleanUrl($data['image_url3']);
        $stmt = $conn->prepare("UPDATE home_welcome SET title=?, subtitle=?, content1=?, content2=?, content3=?, image_url=?, image_url2=?, image_url3=? WHERE id=1");
        $stmt->bind_param("ssssssss", $data['title'], $data['subtitle'], $data['content1'], $data['content2'], $data['content3'], $img1, $img2, $img3);
        $stmt->execute();
    }

    if ($action == 'about') {
        $img1 = cleanUrl($data['image_url']);
        $img2 = cleanUrl($data['image_url2']);
        $img3 = cleanUrl($data['image_url3']);
        $stmt = $conn->prepare("UPDATE site_about SET vision_content=?, mission_content=?, goals_content=?, image_url=?, image_url2=?, image_url3=? WHERE id=1");
        $stmt->bind_param("ssssss", $data['vision_content'], $data['mission_content'], $data['goals_content'], $img1, $img2, $img3);
        $stmt->execute();
    }
    
    if ($action == 'notice') {
        $img = cleanUrl($data['image_url']);
        $stmt = $conn->prepare("UPDATE site_notifications SET image_url=?, enabled=? WHERE id=1");
        $stmt->bind_param("si", $img, $data['enabled']);
        $stmt->execute();
    }

    if ($action == 'news') {
        $img = cleanUrl($data['image_url']);
        $pdf = cleanUrl($data['pdf_url']);
        if ($method == 'POST') {
            $stmt = $conn->prepare("INSERT INTO news (type, date, title, summary, image_url, content, external_link, pdf_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("ssssssss", $data['type'], $data['date'], $data['title'], $data['summary'], $img, $data['content'], $data['external_link'], $pdf);
        } else {
            $stmt = $conn->prepare("UPDATE news SET type=?, date=?, title=?, summary=?, image_url=?, content=?, external_link=?, pdf_url=? WHERE id=?");
            $stmt->bind_param("ssssssssi", $data['type'], $data['date'], $data['title'], $data['summary'], $img, $data['content'], $data['external_link'], $pdf, $data['id']);
        }
        $stmt->execute();
    }
    
    if ($action == 'infra') {
        $img = cleanUrl($data['image_url']);
        if ($method == 'POST') {
            $stmt = $conn->prepare("INSERT INTO infrastructure (title, description, icon, image_url) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("ssss", $data['title'], $data['description'], $data['icon'], $img);
        } else {
            $stmt = $conn->prepare("UPDATE infrastructure SET title=?, description=?, icon=?, image_url=? WHERE id=?");
            $stmt->bind_param("ssssi", $data['title'], $data['description'], $data['icon'], $img, $data['id']);
        }
        $stmt->execute();
    }

    if ($action == 'career') {
        if ($method == 'POST') {
            $stmt = $conn->prepare("INSERT INTO career_scope (title) VALUES (?)");
            $stmt->bind_param("s", $data['title']);
        } else {
            $stmt = $conn->prepare("UPDATE career_scope SET title=? WHERE id=?");
            $stmt->bind_param("si", $data['title'], $data['id']);
        }
        $stmt->execute();
    }

    if ($action == 'depts') {
        $img = cleanUrl($data['image_url']);
        if ($method == 'POST') {
            $stmt = $conn->prepare("INSERT INTO departments (name, slug, summary, image_url) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("ssss", $data['name'], $data['slug'], $data['summary'], $img);
        } else {
            $stmt = $conn->prepare("UPDATE departments SET name=?, slug=?, summary=?, image_url=? WHERE id=?");
            $stmt->bind_param("ssssi", $data['name'], $data['slug'], $data['summary'], $img, $data['id']);
        }
        $stmt->execute();
    }

    ob_clean();
    echo json_encode(["status" => "success"]);
    exit;
}

if ($method === 'DELETE') {
    $id = $_GET['id'];
    try {
        if ($action == 'news') $conn->query("DELETE FROM news WHERE id=$id");
        if ($action == 'infra') $conn->query("DELETE FROM infrastructure WHERE id=$id");
        if ($action == 'career') $conn->query("DELETE FROM career_scope WHERE id=$id");
        if ($action == 'depts') $conn->query("DELETE FROM departments WHERE id=$id");
    } catch (Exception $e) {}
    ob_clean();
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
