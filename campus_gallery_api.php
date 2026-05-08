<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'OPTIONS') { exit; }

$category  = $_GET['category']  ?? '';
$folder_id = $_GET['folder_id'] ?? '';
$type      = $_GET['type']      ?? ''; // 'folders' or 'photos'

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

// ══════════════════════════════════════════════════════════
// GET
// ══════════════════════════════════════════════════════════
if ($method === 'GET') {
    $data = [];

    // Get folders for a category
    if ($type === 'folders' && $category) {
        $stmt = $conn->prepare("SELECT * FROM campus_folders WHERE category=? ORDER BY sort_order ASC, id DESC");
        $stmt->bind_param("s", $category);
        $stmt->execute();
        $res = $stmt->get_result();
        if ($res) while ($r = $res->fetch_assoc()) {
            // Count photos in folder
            $cnt = $conn->prepare("SELECT COUNT(*) as total FROM campus_gallery WHERE folder_id=?");
            $cnt->bind_param("i", $r['id']);
            $cnt->execute();
            $r['photo_count'] = $cnt->get_result()->fetch_assoc()['total'];
            $data[] = $r;
        }
    }
    // Get photos inside a folder
    elseif ($type === 'photos' && $folder_id) {
        $stmt = $conn->prepare("SELECT * FROM campus_gallery WHERE folder_id=? ORDER BY sort_order ASC, id DESC");
        $stmt->bind_param("i", $folder_id);
        $stmt->execute();
        $res = $stmt->get_result();
        if ($res) while ($r = $res->fetch_assoc()) $data[] = $r;
    }
    // Get ALL for public page (folders with their photos)
    elseif ($category) {
        $stmt = $conn->prepare("SELECT * FROM campus_folders WHERE category=? ORDER BY sort_order ASC, id ASC");
        $stmt->bind_param("s", $category);
        $stmt->execute();
        $res = $stmt->get_result();
        if ($res) while ($r = $res->fetch_assoc()) {
            $ps = $conn->prepare("SELECT * FROM campus_gallery WHERE folder_id=? ORDER BY sort_order ASC, id ASC");
            $ps->bind_param("i", $r['id']);
            $ps->execute();
            $photos = [];
            $pres = $ps->get_result();
            if ($pres) while ($p = $pres->fetch_assoc()) $photos[] = $p;
            $r['photos'] = $photos;
            $data[] = $r;
        }
    }
    // Get everything grouped by category
    else {
        $cats = ['facilities','activities','media','videos'];
        foreach ($cats as $c) {
            $fs = $conn->prepare("SELECT * FROM campus_folders WHERE category=? ORDER BY sort_order ASC, id ASC");
            $fs->bind_param("s", $c);
            $fs->execute();
            $fres = $fs->get_result();
            $folders = [];
            if ($fres) while ($r = $fres->fetch_assoc()) {
                $ps = $conn->prepare("SELECT * FROM campus_gallery WHERE folder_id=? ORDER BY sort_order ASC, id ASC");
                $ps->bind_param("i", $r['id']);
                $ps->execute();
                $photos = [];
                $pres = $ps->get_result();
                if ($pres) while ($p = $pres->fetch_assoc()) $photos[] = $p;
                $r['photos'] = $photos;
                $folders[] = $r;
            }
            $data[$c] = $folders;
        }
    }

    echo json_encode($data);
    exit;
}

// ══════════════════════════════════════════════════════════
// Shared input
// ══════════════════════════════════════════════════════════
$input = json_decode(file_get_contents("php://input"), true);

// ══════════════════════════════════════════════════════════
// POST — create folder or photo
// ══════════════════════════════════════════════════════════
if ($method === 'POST') {
    if ($type === 'folders') {
        $title      = $input['title']      ?? '';
        $cat        = $input['category']   ?? 'facilities';
        $cover_url  = cleanUrl($input['cover_url'] ?? '');
        $sort_order = intval($input['sort_order'] ?? 0);

        $stmt = $conn->prepare("INSERT INTO campus_folders (title, category, cover_url, sort_order) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("sssi", $title, $cat, $cover_url, $sort_order);
    } else {
        $fid        = intval($input['folder_id'] ?? 0);
        $title      = $input['title']      ?? '';
        $image_url  = cleanUrl($input['image_url']  ?? '');
        $video_url  = $input['video_url']  ?? '';
        $sort_order = intval($input['sort_order'] ?? 0);

        $stmt = $conn->prepare("INSERT INTO campus_gallery (folder_id, title, image_url, video_url, sort_order) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("isssi", $fid, $title, $image_url, $video_url, $sort_order);
    }

    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $conn->insert_id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

// ══════════════════════════════════════════════════════════
// PUT — update folder or photo
// ══════════════════════════════════════════════════════════
if ($method === 'PUT') {
    $id = intval($input['id'] ?? 0);

    if ($type === 'folders') {
        $title      = $input['title']      ?? '';
        $cover_url  = cleanUrl($input['cover_url'] ?? '');
        $sort_order = intval($input['sort_order'] ?? 0);

        $stmt = $conn->prepare("UPDATE campus_folders SET title=?, cover_url=?, sort_order=? WHERE id=?");
        $stmt->bind_param("ssii", $title, $cover_url, $sort_order, $id);
    } else {
        $title      = $input['title']      ?? '';
        $image_url  = cleanUrl($input['image_url']  ?? '');
        $video_url  = $input['video_url']  ?? '';
        $sort_order = intval($input['sort_order'] ?? 0);

        $stmt = $conn->prepare("UPDATE campus_gallery SET title=?, image_url=?, video_url=?, sort_order=? WHERE id=?");
        $stmt->bind_param("sssii", $title, $image_url, $video_url, $sort_order, $id);
    }

    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "id" => $id]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }
    exit;
}

// ══════════════════════════════════════════════════════════
// DELETE
// ══════════════════════════════════════════════════════════
if ($method === 'DELETE') {
    $id = intval($_GET['id']);

    if ($type === 'folders') {
        // Delete folder and all its photos
        $conn->query("DELETE FROM campus_gallery WHERE folder_id=$id");
        $conn->query("DELETE FROM campus_folders WHERE id=$id");
    } else {
        $conn->query("DELETE FROM campus_gallery WHERE id=$id");
    }
    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
