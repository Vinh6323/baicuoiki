// =========================
// DANH SÁCH SẢN PHẨM
// =========================

const products = [
    {
        id: 1,
        name: "Laptop Dell Inspiron",
        price: 15990000,
        image: "images/laptop.jpg"
    },
    {
        id: 2,
        name: "Chuột Logitech M331",
        price: 350000,
        image: "images/chuot.jpg"
    },
    {
        id: 3,
        name: "Bàn phím DareU EK87",
        price: 690000,
        image: "images/banphim.jpg"
    },
    {
        id: 4,
        name: "Tai nghe Sony",
        price: 1250000,
        image: "images/tainghe.jpg"
    },
    {
        id: 5,
        name: "Webcam Logitech C920",
        price: 1990000,
        image: "images/cam.jpg"
    }
];

// =========================
// LẤY CÁC PHẦN TỬ HTML
// =========================

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");

// =========================
// ĐỊNH DẠNG GIÁ TIỀN
// =========================

function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " VNĐ";
}

// =========================
// HIỂN THỊ DANH SÁCH
// =========================

function displayProducts(list) {

    productList.innerHTML = "";

    if (list.length === 0) {

        message.textContent = "❌ Không tìm thấy sản phẩm.";

        return;
    }

    message.textContent = "";

    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3></h3>

            <p class="price"></p>

            <button>Xem chi tiết</button>
        `;

        card.querySelector("h3").textContent = product.name;

        card.querySelector(".price").textContent =
            formatPrice(product.price);

        productList.appendChild(card);

    });

}

// =========================
// TÌM KIẾM
// =========================

function searchProduct() {

    const keyword =
        searchInput.value.trim().toLowerCase();

    const result = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(result);

}

// =========================
// SỰ KIỆN
// =========================

searchBtn.addEventListener("click", searchProduct);

searchInput.addEventListener("keyup", function (event) {

    if (event.key === "Enter") {

        searchProduct();

    }

});

resetBtn.addEventListener("click", function () {

    searchInput.value = "";

    displayProducts(products);

});

// =========================
// HIỂN THỊ BAN ĐẦU
// =========================

displayProducts(products);