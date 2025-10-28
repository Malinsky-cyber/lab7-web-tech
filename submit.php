<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $gender = htmlspecialchars($_POST['gender']);

    echo "✅ Дані отримано!<br>Ім'я: $name<br>Email: $email<br>Стать: $gender";
} else {
    echo "❌ Невірний метод запиту!";
}
?>