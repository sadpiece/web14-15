<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Результат реєстрації</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="main">
    <div class="content">
        <h1 class="page-title">Результат обробки форми реєстрації</h1>

        <div class="specs-box">
            <?php
            function printUserTable($data)
            {
                $labels = [
                    "name" => "Ім'я",
                    "email" => "Email",
                    "password_length" => "Довжина пароля",
                    "passwords_match" => "Паролі співпадають",
                    "reg_time" => "Час реєстрації"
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
                $name = "";
                if (isset($_POST["name"])) {
                    $name = trim($_POST["name"]);
                }

                $email = "";
                if (isset($_POST["email"])) {
                    $email = trim($_POST["email"]);
                }

                $password = "";
                if (isset($_POST["password"])) {
                    $password = $_POST["password"];
                }

                $passwordConfirm = "";
                if (isset($_POST["password_confirm"])) {
                    $passwordConfirm = $_POST["password_confirm"];
                }

                $passwordsMatch = "Ні";
                if ($password === $passwordConfirm) {
                    $passwordsMatch = "Так";
                }

                $userData = [
                    "name" => $name,
                    "email" => $email,
                    "password" => $password,
                    "passwords_match" => $passwordsMatch,
                    "reg_time" => date("H:i:s, d.m.Y")
                ];

                echo "<p>Дані успішно отримано</p><br>";
                printUserTable($userData);

            } else {
                echo "<p>Дані не передано. Спочатку заповніть форму реєстрації.</p>";
            }
            ?>

            <br>
            <a href="reg.html" class="btn btn-dark">Повернутися до реєстрації</a>
        </div>
    </div>

    <div class="footer">© 2026 Грінченко Д.О.</div>
</div>

</body>
</html>