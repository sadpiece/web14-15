let nextCategoryId = 5;

function openAdminTab(tabId, clickedButton) {
  const panels = document.getElementsByClassName("admin-panel");
  const buttons = document.getElementsByClassName("tab-btn");

  for (let i = 0; i < panels.length; i++) {
    panels[i].classList.remove("active");
  }

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  document.getElementById(tabId).classList.add("active");
  clickedButton.classList.add("active");
}

function updateAdminStats() {
  const catRows = document.querySelectorAll("#categoriesTable tbody tr").length;
  const prodRows = document.querySelectorAll("#productsTable tbody tr").length;

  const statCat = document.getElementById("statCategories");
  const statProd = document.getElementById("statProducts");

  if (statCat) {
    statCat.textContent = catRows;
  }

  if (statProd) {
    statProd.textContent = prodRows;
  }
}

function categoryExists(name, ignoreCell) {
  const cells = document.querySelectorAll("#categoriesTable .cat-name");
  const target = name.toLowerCase();

  for (let i = 0; i < cells.length; i++) {
    if (cells[i] !== ignoreCell && cells[i].textContent.trim().toLowerCase() === target) {
      return true;
    }
  }

  return false;
}

function createActionCell(onEdit, deleteType) {
  const actionsCell = document.createElement("td");
  actionsCell.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn-small btn-edit";
  editBtn.textContent = "Редагувати";
  editBtn.onclick = function () {
    onEdit(this);
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-small btn-delete";
  deleteBtn.textContent = "Видалити";
  deleteBtn.onclick = function () {
    deleteTableRow(this, deleteType);
  };

  actionsCell.appendChild(editBtn);
  actionsCell.appendChild(deleteBtn);
  return actionsCell;
}

function addCategory() {
  const nameInput = document.getElementById("catName");
  const errorBox = document.getElementById("catNameError");
  const catName = nameInput.value.trim();

  errorBox.textContent = "";

  if (catName.length < 2) {
    errorBox.textContent = "*введіть назву категорії (мінімум 2 символи)";
    return false;
  }

  if (categoryExists(catName, null)) {
    errorBox.textContent = "*така категорія вже існує";
    return false;
  }

  const tbody = document.querySelector("#categoriesTable tbody");
  const newRow = document.createElement("tr");

  const idCell = document.createElement("td");
  idCell.textContent = nextCategoryId;

  const nameCell = document.createElement("td");
  nameCell.className = "cat-name";
  nameCell.textContent = catName;

  newRow.appendChild(idCell);
  newRow.appendChild(nameCell);
  newRow.appendChild(createActionCell(editCategory, "category"));

  tbody.appendChild(newRow);
  nextCategoryId++;

  const categorySelect = document.getElementById("prodCategory");
  const newOption = document.createElement("option");
  newOption.value = catName;
  newOption.textContent = catName;
  categorySelect.appendChild(newOption);

  nameInput.value = "";
  updateAdminStats();
  alert("Категорію додано!");
  return false;
}

function addProduct() {
  document.getElementById("prodNameError").textContent = "";
  document.getElementById("prodBrandError").textContent = "";
  document.getElementById("prodCatError").textContent = "";
  document.getElementById("prodPriceError").textContent = "";
  document.getElementById("prodDescError").textContent = "";

  const name = document.getElementById("prodName").value.trim();
  const brand = document.getElementById("prodBrand").value.trim();
  const category = document.getElementById("prodCategory").value;
  const priceText = document.getElementById("prodPrice").value.trim();
  const priceNum = Number(priceText);
  const desc = document.getElementById("prodDesc").value.trim();

  let isValid = true;

  if (name.length < 2) {
    document.getElementById("prodNameError").textContent = "*введіть назву товару";
    isValid = false;
  }

  if (brand.length < 2) {
    document.getElementById("prodBrandError").textContent = "*введіть виробника";
    isValid = false;
  }

  if (category === "") {
    document.getElementById("prodCatError").textContent = "*оберіть категорію зі списку";
    isValid = false;
  }

  if (priceText === "" || Number.isNaN(priceNum) || priceNum <= 0) {
    document.getElementById("prodPriceError").textContent = "*введіть коректну ціну (більше 0)";
    isValid = false;
  }

  if (desc.length < 5) {
    document.getElementById("prodDescError").textContent = "*додайте короткий опис (мінімум 5 символів)";
    isValid = false;
  }

  return isValid;
}

function editCategory(button) {
  const row = button.closest("tr");
  const titleCell = row.querySelector(".cat-name");
  const oldName = titleCell.textContent.trim();
  const newName = prompt("Введіть нову назву категорії:", oldName);

  if (newName === null) {
    return;
  }

  const cleanName = newName.trim();
  if (cleanName.length < 2) {
    alert("Назва категорії має містити мінімум 2 символи.");
    return;
  }

  if (categoryExists(cleanName, titleCell)) {
    alert("Така категорія вже існує.");
    return;
  }

  titleCell.textContent = cleanName;

  const categorySelect = document.getElementById("prodCategory");
  for (let i = 0; i < categorySelect.options.length; i++) {
    if (categorySelect.options[i].value === oldName) {
      categorySelect.options[i].value = cleanName;
      categorySelect.options[i].textContent = cleanName;
    }
  }

  const productRows = document.querySelectorAll("#productsTable tbody tr");
  for (let i = 0; i < productRows.length; i++) {
    const catCell = productRows[i].cells[4];
    if (catCell && catCell.textContent.trim() === oldName) {
      catCell.textContent = cleanName;
    }
  }
}

function editProduct(button) {
  const row = button.closest("tr");
  const titleCell = row.querySelector(".prod-title");
  const priceCell = row.querySelector(".prod-price");

  const newTitle = prompt("Нова назва товару:", titleCell.textContent);
  if (newTitle === null) {
    return;
  }

  if (newTitle.trim().length < 2) {
    alert("Назва товару має містити мінімум 2 символи.");
    return;
  }
  titleCell.textContent = newTitle.trim();

  const currentPrice = priceCell.textContent.replace(" грн", "").trim();
  const newPrice = prompt("Нова ціна (грн):", currentPrice);
  if (newPrice === null) {
    return;
  }

  const parsedPrice = Number(newPrice.trim());
  if (newPrice.trim() !== "" && !Number.isNaN(parsedPrice) && parsedPrice > 0) {
    priceCell.textContent = parsedPrice + " грн";
  } else {
    alert("Введіть коректну ціну (число більше 0).");
  }
}

function deleteTableRow(button, type) {
  let text = "цей товар";
  if (type === "category") {
    text = "цю категорію";
  }

  const confirmed = confirm("Ви впевнені, що хочете видалити " + text + "?");

  if (confirmed) {
    const row = button.closest("tr");

    if (type === "category") {
      const catName = row.querySelector(".cat-name").textContent.trim();
      const categorySelect = document.getElementById("prodCategory");
      for (let i = 0; i < categorySelect.options.length; i++) {
        if (categorySelect.options[i].value === catName) {
          categorySelect.remove(i);
          break;
        }
      }
    }

    row.remove();
    updateAdminStats();
  }
}