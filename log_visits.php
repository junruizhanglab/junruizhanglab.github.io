<?php
header('Content-Type: application/json');

// Read the JSON input from the request
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Validate the input data
if ($data && isset($data['timestamp']) && isset($data['location']) && isset($data['ip'])) {
    // Define the log file path
    $log_file = 'visitor_locations.log';
    
    // Format the log entry
    $log_entry = sprintf(
        "[%s] Location: %s, IP: %s\n",
        $data['timestamp'],
        $data['location'],
        $data['ip']
    );
    
    // Attempt to write to the log file
    if (file_put_contents($log_file, $log_entry, FILE_APPEND) === false) {
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Failed to write to log file']);
        exit;
    }
    
    http_response_code(200);
    echo json_encode(['status' => 'success']);
} else {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid or missing data']);
}
?>