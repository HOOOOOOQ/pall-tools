<?php
// proxy.php - taruh satu folder dengan palltols.html di hosting PHP, lalu isi PROXY='proxy.php'
header('Access-Control-Allow-Origin: *');
$u = $_GET['url'] ?? '';
$p = parse_url($u);
if (!$p || ($p['scheme'] ?? '') !== 'https' || ($p['host'] ?? '') !== 'api.nexadev.my.id') {
  http_response_code(400); exit('host tidak diizinkan');
}
$c = curl_init($u);
curl_setopt_array($c, [
  CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 3,
  CURLOPT_REDIR_PROTOCOLS => CURLPROTO_HTTPS, CURLOPT_TIMEOUT => 30,
  CURLOPT_USERAGENT => 'Mozilla/5.0 PallTols',
]);
$body = curl_exec($c);
$code = curl_getinfo($c, CURLINFO_HTTP_CODE);
$type = curl_getinfo($c, CURLINFO_CONTENT_TYPE);
curl_close($c);
if ($body === false) { http_response_code(502); exit('gagal terhubung ke API'); }
http_response_code($code ?: 502);
if ($type) header('Content-Type: ' . $type);
echo $body;
