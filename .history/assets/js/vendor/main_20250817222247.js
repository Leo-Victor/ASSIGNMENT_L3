// js/main.js
const defaultProducts = [
  {
    id: 1,
    name: "Samsung Galaxy A56 5G",
    price: "5,999,000 ₫",
    brand: "Samsung",
    image: "images/phones/SamSung/SamSung_Galaxy_A56_5G_3.png",
    desc: "Màn hình đẹp, pin trâu",
    rating: 5,
  },
  {
    id: 2,
    name: "iPhone 14 Pro",
    price: "25,990,000 ₫",
    brand: "Apple",
    image: "images/phones/iphone14promax.jpg",
    desc: "Hiệu năng mạnh mẽ",
    rating: 4,
  },
  {
    id: 3,
    name: "OPPO Reno6",
    price: "10,990,000 ₫",
    brand: "OPPO",
    image: "images/phones/oppo-reno6-5g-aurora-600x600.jpg",
    desc: "Sạc nhanh, camera đẹp",
    rating: 5,
  },
  {
    id: 4,
    name: "Xiaomi Redmi Note 12",
    price: "6,490,000 ₫",
    brand: "Xiaomi",
    image: "images/phones/xiaomi-redmi-note-12.jpg",
    desc: "Pin khủng, giá rẻ",
    rating: 4,
  },
];

// Nếu chưa có dữ liệu trong localStorage thì set mặc định
if (!localStorage.getItem("products")) {
  localStorage.setItem("products", JSON.stringify(defaultProducts));
}

document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");

  // Hiển thị danh sách sản phẩm
  function renderProducts() {
    products.forEach((product) => {
      const item = document.createElement("div");
      item.classList.add("product");

      item.innerHTML = `
              <img src="${product.image}" alt="${product.name}">
              <h3>${product.name}</h3>
              <p>${product.price.toLocaleString("vi-VN")} ₫</p>
              <button data-id="${product.id}">Thêm vào giỏ</button>
          `;

      productList.appendChild(item);
    });
  }

  // Gọi hàm render
  //renderProducts();

  // Xử lý click "Thêm vào giỏ"
  if (productList) {
    // Xử lý click "Thêm vào giỏ"
    productList.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const id = e.target.getAttribute("data-id");
        const product = products.find((p) => p.id == id);
        alert(`Đã thêm ${product.name} vào giỏ hàng!`);
      }
    });
  }
});

// document
//   .getElementById("brand-filter")
//   .addEventListener("change", applyFilters);
// document.getElementById("sort-select").addEventListener("change", applyFilters);
// document
//   .getElementById("search-input")
//   .addEventListener("keypress", function (e) {
//     if (e.key === "Enter") applyFilters();
//   });
const brandFilter = document.getElementById("brand-filter");
if (brandFilter) {
  brandFilter.addEventListener("change", applyFilters);
}

const sortSelect = document.getElementById("sort-select");
if (sortSelect) {
  sortSelect.addEventListener("change", applyFilters);
}

const searchInput = document.getElementById("search-input");
if (searchInput) {
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") applyFilters();
  });
}

function applyFilters() {
  let filtered = [...products];

  // Lọc hãng
  const brand = document.getElementById("brand-filter").value;
  if (brand) {
    filtered = filtered.filter((p) => p.brand === brand);
  }

  // Tìm kiếm
  const keyword = document
    .getElementById("search-input")
    .value.trim()
    .toLowerCase();
  if (keyword) {
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(keyword));
  }

  // Sắp xếp
  const sortValue = document.getElementById("sort-select").value;
  if (sortValue === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortValue === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortValue === "name-asc")
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sortValue === "name-desc")
    filtered.sort((a, b) => b.name.localeCompare(a.name));

  document.querySelectorAll(".pagination").forEach((el) => el.remove());
  renderProducts(filtered);
}

// /*Slide show*/

// let currentIndex = 0;
// const slides = document.querySelectorAll(".banner-slideshow img");
// const totalSlides = slides.length;
// const slideshow = document.querySelector(".banner-slideshow");

// function showSlide(index) {
//   currentIndex = (index + totalSlides) % totalSlides;
//   slideshow.style.transform = `translateX(-${currentIndex * 100}%)`;
// }

// // Tự động chạy sau 4 giây
// setInterval(() => {
//   showSlide(currentIndex + 1);
// }, 4000);
