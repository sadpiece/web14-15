<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Результат додавання товару</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="main">
    <div class="content">
        <h1 class="page-title">Результат додавання товару в каталог</h1>

        <div class="specs-box">
            <?php
            function printProductTable($data){
                $labels = [
                    "name" => "Назва товару",
                    "brand" => "Виробник",
                    "category" => "Категорія",
                    "price" => "Ціна",
                    "description" => "Опис товару",
                    "image" => "Файл зображення",
                    "added_at" => "Час додавання"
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
                $prodName = "";
                if (isset($_POST["prodName"])) {
                    $prodName = trim($_POST["prodName"]);
                }

                $prodBrand = "";
                if (isset($_POST["prodBrand"])) {
                    $prodBrand = trim($_POST["prodBrand"]);
                }

                $prodCategory = "";
                if (isset($_POST["prodCategory"])) {
                    $prodCategory = trim($_POST["prodCategory"]);
                }

                $prodPrice = "";
                if (isset($_POST["prodPrice"])) {
                    $prodPrice = trim($_POST["prodPrice"]);
                }

                $prodDesc = "";
                if (isset($_POST["prodDesc"])) {
                    $prodDesc = trim($_POST["prodDesc"]);
                }

                $imageName = "Не завантажено";
                if (isset($_FILES["prodImage"]) && $_FILES["prodImage"]["name"] !== "") {
                    $imageName = $_FILES["prodImage"]["name"];
                }

                $productData = [
                    "name" => $prodName,
                    "brand"  => $prodBrand,
                    "category" => $prodCategory,
                    "price" => $prodPrice . " грн",
                    "description" => $prodDesc,
                    "image" => $imageName,
                    "added_at" => date("H:i:s, d.m.Y")
                ];

                echo "<p>Товар успішно оброблено</p><br>";
                printProductTable($productData);
                
            } else {
                echo "<p>Дані товару не передано. Спочатку заповніть форму в адмін-панелі.</p>";
            }
            ?>

            <br>
            <a href="admin.html" class="btn btn-dark">Повернутися в адмін-панель</a>
        </div>
    </div>

    <div class="footer">© 2026 Грінченко Д.О.</div>
</div>

</body>
</html>