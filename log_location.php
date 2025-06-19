<?php
header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);
if (isset($data['location'])) {
    $location = $data['location'];
    // Append to a file or save to a database
    file_put_contents('visitor_locations.log', date('Y-m-d H:i:s') . " - $location\n", FILE_APPEND);
    echo json_encode(['status' => 'success']);
} else {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid data']);
}
?>