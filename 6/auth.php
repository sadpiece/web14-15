<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Результат авторизації</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="main">
    <div class="content">
        <h1 class="page-title">Результат обробки форми авторизації</h1>

        <div class="specs-box">
            <?php
            function printLoginTable($data)
            {
                $labels = [
                    "email" => "Email користувача",
                    "password_status" => "Статус пароля",
                    "login_time" => "Час авторизації"
                ];

                echo "<table class='specs-table'>";

                foreach ($data as $key => $value) {
                    $title = $key;
                    if (isset($labels[$key])) {
                        $title = $labels[$key];
                    }

                    echo "<tr>";
                    echo "<td class='spec-name'>" . $title . "</td>";
                    echo "<td class='spec-value'>" . htmlspecialchars((string)$value) . "</td>";
                    echo "</tr>";
                }

                echo "</table>";
            }

            if ($_SERVER["REQUEST_METHOD"] == "POST") {
                $email = "";
                if (isset($_POST["email"])) {
                    $email = trim($_POST["email"]);
                }

                $password = "";
                if (isset($_POST["password"])) {
                    $password = $_POST["password"];
                }

                $loginData = [
                    "email" => $email,
                    "password" => $password,
                    "login_time" => date("H:i:s, d.m.Y")
                ];

                echo "<p>Дані авторизації успішно отримано</p><br>";
                printLoginTable($loginData);

            } else {
                echo "<p>Дані не передано. Спочатку заповніть форму входу.</p>";
            }
            ?>

            <br>
            <a href="auth.html" class="btn btn-dark">Повернутися до входу</a>
        </div>
    </div>

    <div class="footer">© 2026 Грінченко Д.О.</div>
</div>

</body>
</html>