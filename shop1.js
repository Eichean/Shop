let products = [];
let selectedIndex = null;

const shopForm = document.getElementById("shopForm");
const productId = document.getElementById("productId");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productQty = document.getElementById("productQty");
const productCategory = document.getElementById("productCategory");

const btnAdd = document.getElementById("btnAdd");
const btnUpdate = document.getElementById("btnUpdate");
const tableBody = document.getElementById("tableBody");

function showTable() {
    tableBody.innerHTML = "";

    products.forEach((item, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>$${parseFloat(item.price).toFixed(2)}</td>
                <td>${item.qty}</td>
                <td>${item.category}</td>
                <td>
                    <button type="button" class="btn btn-success btn-sm me-1" onclick="onEdit(${index})">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button type="button" class="btn btn-success btn-sm" onclick="onDelete(${index})">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

shopForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
        id: productId.value,
        name: productName.value,
        price: productPrice.value,
        qty: productQty.value,
        category: productCategory.value
    };

    if (selectedIndex === null) {
        products.push(data);
    } else {
        products[selectedIndex] = data;
        selectedIndex = null;
        btnUpdate.classList.add("d-none");
        btnAdd.classList.remove("d-none");
    }

    shopForm.reset();
    showTable();
});

function onEdit(index) {
    selectedIndex = index;
    const item = products[index];

    productId.value = item.id;
    productName.value = item.name;
    productPrice.value = item.price;
    productQty.value = item.qty;
    productCategory.value = item.category;

    btnAdd.classList.add("d-none");
    btnUpdate.classList.remove("d-none");
}

function onDelete(index) {
    if (confirm("Are you sure?")) {
        products.splice(index, 1);

        if (selectedIndex === index) {
            selectedIndex = null;
            shopForm.reset();
            btnUpdate.classList.add("d-none");
            btnAdd.classList.remove("d-none");
        }

        showTable();
    }
}

showTable();