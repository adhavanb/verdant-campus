<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "jkk_campus";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}
