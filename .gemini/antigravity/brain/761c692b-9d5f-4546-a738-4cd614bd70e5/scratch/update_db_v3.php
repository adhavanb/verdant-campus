<?php
include 'db.php';

$sql = "ALTER TABLE about_persons 
        ADD COLUMN IF NOT EXISTS official_label VARCHAR(255) AFTER quote";

if ($conn->query($sql) === TRUE) {
    echo "Column official_label added successfully.\n";
} else {
    echo "Error updating table: " . $conn->error . "\n";
}

$conn->close();
?>
