<?php
include 'db.php';

$sql = "ALTER TABLE about_persons ADD COLUMN IF NOT EXISTS full_message TEXT AFTER message";

if ($conn->query($sql) === TRUE) {
    echo "Column full_message added successfully (or already exists).\n";
} else {
    echo "Error adding column: " . $conn->error . "\n";
}

$conn->close();
?>
