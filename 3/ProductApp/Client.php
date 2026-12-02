<?php 
$url = "http://localhost:3001/api/product";
$result = null;
//
if($_SERVER['REQUEST_METHOD'] == 'POST'){
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'], 
        CURLOPT_POSTFIELDS => json_encode($_POST),
        CURLOPT_RETURNTRANSFER => true
    ]);
   $result = json_decode(curl_exec($ch), true);
   curl_close($ch);
}
$data = json_decode(file_get_contents($url), true);
$products = $data['data'] ?? [];

?>
<form method="post">
    <input type="text" name="name" required>
    <input type="text" name="price" required>
    <button type="submit">Add product</button>
</form>

<p><?= htmlspecialchars($result['message'] ?? '') ?></p>

<h3>product list</h3>
<table border="1" cellpadding="8">
    <tr><th>#</th><th>Product</th><th>Price</th></tr>
    <?php foreach($products as $i => $p): ?>

        <tr>
            <td><?= $i + 1 ?></td>
            <td><?= htmlspecialchars($p['name'] ?? '') ?></td>
            <td><?= htmlspecialchars($p['price'] ?? '') ?></td>
        </tr>
        <?php endforeach; ?>
</table>