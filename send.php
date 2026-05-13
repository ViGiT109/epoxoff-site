<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed'], JSON_UNESCAPED_UNICODE);
    exit;
}

if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
    exit;
}

if (isset($_POST['_ts'])) {
    $elapsed = time() - (int)$_POST['_ts'];
    if ($elapsed < 3 || $elapsed > 86400) {
        echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

$name = trim($_POST['name'] ?? '');
$contact = trim($_POST['contact'] ?? '');
if ($name === '' || mb_strlen($name) > 100) {
    echo json_encode(['error' => 'Укажите имя.'], JSON_UNESCAPED_UNICODE);
    exit;
}
if ($contact === '' || mb_strlen($contact) > 200) {
    echo json_encode(['error' => 'Укажите телефон или Telegram.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$consent = $_POST['consent'] ?? '';
if ($consent !== '1') {
    echo json_encode(['error' => 'Необходимо согласие на обработку персональных данных.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$description = trim($_POST['description'] ?? '');
if (mb_strlen($description) > 5000) {
    $description = mb_substr($description, 0, 5000) . '…';
}

$attachments = [];
$maxFileSize = 3 * 1024 * 1024;
$maxFiles = 8;
$totalSize = 0;
$allowedTypes = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/gif' => 'gif', 'image/webp' => 'webp'];

if (!empty($_FILES['photos'])) {
    $files = $_FILES['photos'];
    $count = min(count($files['name']), $maxFiles);

    for ($i = 0; $i < $count; $i++) {
        if ($files['error'][$i] !== UPLOAD_ERR_OK) continue;

        $size = $files['size'][$i];
        if ($size > $maxFileSize) {
            echo json_encode(['error' => 'Фото слишком большое. Максимум 3 МБ на файл.'], JSON_UNESCAPED_UNICODE);
            exit;
        }
        $totalSize += $size;
        if ($totalSize > 24 * 1024 * 1024) {
            echo json_encode(['error' => 'Общий размер фото превышает 24 МБ.'], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $type = mime_content_type($files['tmp_name'][$i]);
        if (!isset($allowedTypes[$type])) {
            echo json_encode(['error' => 'Недопустимый формат файла: ' . htmlspecialchars($files['name'][$i])], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $attachments[] = [
            'name' => $files['name'][$i],
            'type' => $type,
            'path' => $files['tmp_name'][$i],
        ];
    }
}

$to = 'vova.sanin@gmail.com';
$subject = '=?' . 'UTF-8?B?' . base64_encode('Новая заявка с epoxoff.ru — ' . $name) . '?=';

$bodyHtml = '<!DOCTYPE html><html><body style="font-family:-apple-system,BlinkMacSystemFont,Arial,sans-serif;color:#1C1410;max-width:600px">';
$bodyHtml .= '<h2 style="color:#C4622D;margin:0 0 16px">Новая заявка с epoxoff.ru</h2>';
$bodyHtml .= '<table cellpadding="6" style="border-collapse:collapse">';
$bodyHtml .= '<tr><td style="color:#8A7B6B;white-space:nowrap;vertical-align:top">Имя</td><td>' . htmlspecialchars($name) . '</td></tr>';
$bodyHtml .= '<tr><td style="color:#8A7B6B;white-space:nowrap;vertical-align:top">Контакт</td><td>' . htmlspecialchars($contact) . '</td></tr>';
if ($description !== '') {
    $bodyHtml .= '<tr><td style="color:#8A7B6B;white-space:nowrap;vertical-align:top">Задача</td><td>' . nl2br(htmlspecialchars($description)) . '</td></tr>';
}
$bodyHtml .= '<tr><td style="color:#8A7B6B;white-space:nowrap;vertical-align:top">Дата</td><td>' . date('d.m.Y H:i') . '</td></tr>';
$bodyHtml .= '<tr><td style="color:#8A7B6B;white-space:nowrap;vertical-align:top">Согласие ПД</td><td>Получено</td></tr>';
if (count($attachments)) {
    $bodyHtml .= '<tr><td style="color:#8A7B6B;white-space:nowrap;vertical-align:top">Фото</td><td>' . count($attachments) . ' шт.</td></tr>';
}
$bodyHtml .= '</table>';
$bodyHtml .= '<p style="color:#AA9D8E;font-size:13px;margin-top:24px">' . $_SERVER['REMOTE_ADDR'] . ' · ' . date('d.m.Y H:i') . '</p>';
$bodyHtml .= '</body></html>';

$boundary = '----FormBoundary' . md5(uniqid(mt_rand(), true));
$headers = "MIME-Version: 1.0\r\n";
$headers .= "From: site@epoxoff.ru\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

$message = "--$boundary\r\n";
$message .= "Content-Type: text/html; charset=UTF-8\r\n";
$message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$message .= $bodyHtml . "\r\n";

foreach ($attachments as $file) {
    $content = chunk_split(base64_encode(file_get_contents($file['path'])));
    $message .= "--$boundary\r\n";
    $message .= "Content-Type: {$file['type']}; name=\"{$file['name']}\"\r\n";
    $message .= "Content-Disposition: attachment; filename=\"{$file['name']}\"\r\n";
    $message .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $message .= $content . "\r\n";
}

$message .= "--$boundary--";

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode(['error' => 'Ошибка отправки. Позвоните +7 963 094-09-68 или напишите в Telegram @vigit.'], JSON_UNESCAPED_UNICODE);
}
