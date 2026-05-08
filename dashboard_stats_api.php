<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include 'db.php';

$stats = [
    "tenders" => 0,
    "gallery" => 0,
    "heroes" => 0,
    "newsletter" => 0,
    "messages" => 0,
    "folders" => 0
];

// Get Tenders count
$res = $conn->query("SELECT COUNT(*) as total FROM tenders");
if ($res) $stats['tenders'] = $res->fetch_assoc()['total'];

// Get Gallery Photos count
$res = $conn->query("SELECT COUNT(*) as total FROM campus_gallery");
if ($res) $stats['gallery'] = $res->fetch_assoc()['total'];

// Get Gallery Folders count
$res = $conn->query("SELECT COUNT(*) as total FROM campus_folders");
if ($res) $stats['folders'] = $res->fetch_assoc()['total'];

// Get Hero Banners count
$res = $conn->query("SELECT COUNT(*) as total FROM hero_sections");
if ($res) $stats['heroes'] = $res->fetch_assoc()['total'];

// Get Newsletter count
$res = $conn->query("SELECT COUNT(*) as total FROM newsletters");
if ($res) $stats['newsletter'] = $res->fetch_assoc()['total'];

// Get Messages count
$res = $conn->query("SELECT COUNT(*) as total FROM contact_messages");
if ($res) $stats['messages'] = $res->fetch_assoc()['total'];

echo json_encode($stats);
?>
