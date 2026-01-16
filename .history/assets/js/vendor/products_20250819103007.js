// const defaultProducts = [
//   {
//     id: 1,
//     name: "SamSung Galaxy A56 5G",
//     price: "5,999,000 ₫",
//     brand: "SamSung",
//     image: "images/phones/SamSung/SamSung_Galaxy_A56_5G_3.png",
//     desc: "Cũng đẹp",
//     rating: 5,
//   },
//   {
//     id: 2,
//     name: "iPhone 14 Pro",
//     price: "25,990,000 ₫",
//     brand: "Apple",
//     image: "images/phones/iphone-14-pro.jpg",
//     desc: "Hiệu năng mạnh mẽ",
//     rating: 4,
//   },
//   {
//     id: 3,
//     name: "OPPO Reno6",
//     price: "10,990,000 ₫",
//     brand: "Oppo",
//     image: "images/phones/oppo-reno6-5g-aurora-600x600.jpg",
//     desc: "Sạc siêu nhanh, camera đẹp",
//     rating: 5,
//   },
// ];

// // Nếu localStorage chưa có thì set default
// if (!localStorage.getItem("products")) {
//   localStorage.setItem("products", JSON.stringify(defaultProducts));
// }

// let products = JSON.parse(localStorage.getItem("products")) || [];
// // ... phần render, filter, sort như bạn viết
// const productList = document.getElementById("product-list");
// const brandFilter = document.getElementById("brand-filter");
// const sortSelect = document.getElementById("sort-select");

// let currentPage = 1;
// const itemsPerPage = 16;
// let filteredProducts = [...products]; // danh sách sản phẩm sau khi lọc và sắp xếp

// // Hàm render tổng hợp: lọc, sắp xếp, phân trang
// function renderProducts(filterBrand = "All", sortType = "default") {
//   // Lọc theo hãng
//   filteredProducts =
//     filterBrand === "All"
//       ? [...products]
//       : products.filter((p) => p.brand === filterBrand);

//   // Sắp xếp
//   if (sortType === "price-asc") {
//     filteredProducts.sort(
//       (a, b) =>
//         parseInt(a.price.replace(/[^\d]/g, "")) -
//         parseInt(b.price.replace(/[^\d]/g, ""))
//     );
//   } else if (sortType === "price-desc") {
//     filteredProducts.sort(
//       (a, b) =>
//         parseInt(b.price.replace(/[^\d]/g, "")) -
//         parseInt(a.price.replace(/[^\d]/g, ""))
//     );
//   } else if (sortType === "name-asc") {
//     filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
//   } else if (sortType === "name-desc") {
//     filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
//   }

//   // Phân trang
//   productList.innerHTML = "";
//   const start = (currentPage - 1) * itemsPerPage;
//   const end = start + itemsPerPage;
//   const pageProducts = filteredProducts.slice(start, end);

//   pageProducts.forEach((p, index) => {
//     let descShort = p.desc || "";
//     if (descShort.length > 30) descShort = descShort.substring(0, 30) + "...";

//     productList.innerHTML += `
//         <div class="product-card">
//             <img src="${p.image}" alt="${p.name}">
//             <h3>${p.name}</h3>
//             <p>Giá: ${p.price}</p>
//             <p>Hãng: ${p.brand}</p>
//             <p>Đánh giá: ⭐⭐⭐⭐⭐ ${p.rating || 0}</p>
//             <p>${descShort}</p>
//         </div>
//         `;
//   });

//   renderPagination();
//   attachEditDeleteEvents();
// }

// // Phân trang
// function renderPagination() {
//   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
//   let paginationHTML = `<div class="pagination"><button onclick="prevPage()"><</button>`;
//   for (let i = 1; i <= totalPages; i++) {
//     paginationHTML += `<button onclick="goToPage(${i})" class="${
//       i === currentPage ? "active" : ""
//     }">${i}</button>`;
//   }
//   paginationHTML += `<button onclick="nextPage()">></button></div>`;

//   const oldPagination = document.querySelector(".pagination");
//   if (oldPagination) oldPagination.remove();

//   productList.insertAdjacentHTML("afterend", paginationHTML);
// }

// function goToPage(page) {
//   currentPage = page;
//   renderProducts(brandFilter.value, sortSelect.value);
// }

// function prevPage() {
//   if (currentPage > 1) {
//     currentPage--;
//     renderProducts(brandFilter.value, sortSelect.value);
//   }
// }

// function nextPage() {
//   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
//   if (currentPage < totalPages) {
//     currentPage++;
//     renderProducts(brandFilter.value, sortSelect.value);
//   }
// }

// // Event lọc và sắp xếp
// brandFilter.addEventListener("change", function () {
//   currentPage = 1;
//   renderProducts(this.value, sortSelect.value);
// });

// sortSelect.addEventListener("change", function () {
//   currentPage = 1;
//   renderProducts(brandFilter.value, this.value);
// });

// // Render ban đầu
// renderProducts();

// ====== Khởi tạo sản phẩm mặc định ======
// ================== DỮ LIỆU SẢN PHẨM MẶC ĐỊNH ==================
// ================== DỮ LIỆU SẢN PHẨM MẶC ĐỊNH ==================


let products = JSON.parse(localStorage.getItem("products")) || [];

// ================== BIẾN & DOM ==================
const productList = document.getElementById("product-list");
const brandFilter = document.getElementById("brand-filter");
const sortSelect = document.getElementById("sort-select");
const searchInput = document.getElementById("search-input");

// Overlay
const overlay = document.getElementById("product-overlay");
const overlayCloseBtn = document.getElementById("overlay-close");
const overlayIframe = document.getElementById("overlay-iframe");

let currentPage = 1;
const itemsPerPage = 12;
let filteredProducts = [...products];

// ================== HÀM RENDER ==================
function renderProducts(filterBrand = "All", sortType = "default", keyword = "") {
  products = JSON.parse(localStorage.getItem("products")) || [];
  filteredProducts =
    filterBrand === "All"
      ? [...products]
      : products.filter((p) => p.brand.toLowerCase() === filterBrand.toLowerCase());

  if (keyword.trim() !== "") {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  if (sortType === "price-asc") {
    filteredProducts.sort(
      (a, b) =>
        parseInt(a.price.replace(/[^\d]/g, "")) -
        parseInt(b.price.replace(/[^\d]/g, ""))
    );
  } else if (sortType === "price-desc") {
    filteredProducts.sort(
      (a, b) =>
        parseInt(b.price.replace(/[^\d]/g, "")) -
        parseInt(a.price.replace(/[^\d]/g, ""))
    );
  } else if (sortType === "name-asc") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === "name-desc") {
    filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
  }

  productList.innerHTML = "";
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageProducts = filteredProducts.slice(start, end);

  if (pageProducts.length === 0) {
    productList.innerHTML = "<p>Không tìm thấy sản phẩm nào!</p>";
    renderPagination();
    return;
  }

  pageProducts.forEach((p, i) => {
    let descShort = p.desc || "";
    if (descShort.length > 40) descShort = descShort.substring(0, 40) + "...";

    // Dùng data-key để tra cứu lại sản phẩm gốc -> hạn chế trùng tên bằng name+brand
    const dataKey = encodeURIComponent(`${p.name}__${p.brand}`);

    productList.insertAdjacentHTML("beforeend", `
      <div class="product-card" data-key="${dataKey}">
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p class="price">${p.price}</p>
          <p class="brand">Hãng: ${p.brand}</p>
          <p>⭐ ${p.rating || 0}</p>
          <p>${descShort}</p>
      </div>
    `);
  });

  // Gắn click mở overlay
  attachCardClick();
  renderPagination();
}

function attachCardClick() {
  const cards = document.querySelectorAll(".product-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const key = decodeURIComponent(card.getAttribute("data-key"));
      // Tìm sản phẩm tương ứng trong toàn bộ products
      const [name, brand] = key.split("__");
      const fullList = JSON.parse(localStorage.getItem("products")) || [];
      const found = fullList.find(p => p.name === name && p.brand === brand);
      if (found) {
        // Lưu sản phẩm vào sessionStorage cho product-detail.html dùng
        sessionStorage.setItem("selectedProduct", JSON.stringify(found));
        openOverlay();
      } else {
        alert("Không tìm thấy dữ liệu sản phẩm!");
      }
    });
  });
}

// ================== OVERLAY CONTROL ==================
function openOverlay() {
  overlayIframe.src = "product-detail.html"; // nạp trang chi tiết
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeOverlay() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  overlayIframe.src = ""; // giải phóng nội dung
}

overlayCloseBtn.addEventListener("click", closeOverlay);
overlay.addEventListener("click", (e) => {
  // click nền tối để đóng
  if (e.target === overlay) closeOverlay();
});

// ================== PHÂN TRANG ==================
function renderPagination() {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  let paginationHTML = `<div class="pagination"><button onclick="prevPage()"><</button>`;
  for (let i = 1; i <= totalPages; i++) {
    paginationHTML += `<button onclick="goToPage(${i})" class="${i === currentPage ? "active" : ""}">${i}</button>`;
  }
  paginationHTML += `<button onclick="nextPage()">></button></div>`;

  const oldPagination = document.querySelector(".pagination");
  if (oldPagination) oldPagination.remove();

  productList.insertAdjacentHTML("afterend", paginationHTML);
}

function goToPage(page) {
  currentPage = page;
  renderProducts(brandFilter.value, sortSelect.value, searchInput.value);
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderProducts(brandFilter.value, sortSelect.value, searchInput.value);
  }
}

function nextPage() {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderProducts(brandFilter.value, sortSelect.value, searchInput.value);
  }
}

// ================== EVENT ==================
brandFilter.addEventListener("change", function () {
  currentPage = 1;
  renderProducts(this.value, sortSelect.value, searchInput.value);
});

sortSelect.addEventListener("change", function () {
  currentPage = 1;
  renderProducts(brandFilter.value, this.value, searchInput.value);
});

searchInput.addEventListener("input", function () {
  currentPage = 1;
  renderProducts(brandFilter.value, sortSelect.value, this.value);
});

// ================== CHẠY BAN ĐẦU ==================
renderProducts();

// Expose pagination functions to global (used in inline onclick)
window.goToPage = goToPage;
window.prevPage = prevPage;
window.nextPage = nextPage;


// Hàm cập nhật số lượng hiển thị ở icon giỏ hàng
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
    document.getElementById("cart-count").textContent = count;
  }

  // Gọi hàm mỗi khi load trang
  document.addEventListener("DOMContentLoaded", updateCartCount);
