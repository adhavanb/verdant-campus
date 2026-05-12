<?php
include 'db.php';

$sql = "ALTER TABLE about_persons 
        ADD COLUMN IF NOT EXISTS heading VARCHAR(255) AFTER role,
        ADD COLUMN IF NOT EXISTS quote TEXT AFTER heading";

if ($conn->query($sql) === TRUE) {
    echo "Columns heading and quote added successfully.\n";
} else {
    echo "Error updating table: " . $conn->error . "\n";
}

$conn->close();
?>
