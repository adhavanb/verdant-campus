<?php
include 'db.php';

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

try {
    // Clean Home Welcome
    $res = $conn->query("SELECT * FROM home_welcome");
    while ($row = $res->fetch_assoc()) {
        $img1 = cleanUrl($row['image_url']);
        $img2 = cleanUrl($row['image_url2']);
        $img3 = cleanUrl($row['image_url3']);
        $conn->query("UPDATE home_welcome SET image_url='$img1', image_url2='$img2', image_url3='$img3' WHERE id=".$row['id']);
    }

    // Clean Site About
    $res = $conn->query("SELECT * FROM site_about");
    while ($row = $res->fetch_assoc()) {
        $img1 = cleanUrl($row['image_url']);
        $img2 = cleanUrl($row['image_url2']);
        $img3 = cleanUrl($row['image_url3']);
        $conn->query("UPDATE site_about SET image_url='$img1', image_url2='$img2', image_url3='$img3' WHERE id=".$row['id']);
    }

    // Clean News
    $res = $conn->query("SELECT * FROM news");
    while ($row = $res->fetch_assoc()) {
        $img = cleanUrl($row['image_url']);
        $pdf = cleanUrl($row['pdf_url']);
        $conn->query("UPDATE news SET image_url='$img', pdf_url='$pdf' WHERE id=".$row['id']);
    }

    // Clean Infrastructure
    $res = $conn->query("SELECT * FROM infrastructure");
    while ($row = $res->fetch_assoc()) {
        $img = cleanUrl($row['image_url']);
        $conn->query("UPDATE infrastructure SET image_url='$img' WHERE id=".$row['id']);
    }

    // Clean Departments
    $res = $conn->query("SELECT * FROM departments");
    while ($row = $res->fetch_assoc()) {
        $img = cleanUrl($row['image_url']);
        $conn->query("UPDATE departments SET image_url='$img' WHERE id=".$row['id']);
    }

    // Clean Faculty
    $res = $conn->query("SELECT * FROM faculty");
    while ($row = $res->fetch_assoc()) {
        $img = cleanUrl($row['photo_url']);
        $conn->query("UPDATE faculty SET photo_url='$img' WHERE id=".$row['id']);
    }

    // Clean Site Notifications
    $res = $conn->query("SELECT * FROM site_notifications");
    while ($row = $res->fetch_assoc()) {
        $img = cleanUrl($row['image_url']);
        $conn->query("UPDATE site_notifications SET image_url='$img' WHERE id=".$row['id']);
    }

    echo json_encode(["status" => "success", "message" => "Database successfully cleaned! All localhost references removed."]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
