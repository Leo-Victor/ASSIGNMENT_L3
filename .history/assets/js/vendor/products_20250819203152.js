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
const itemsPerPage = 8;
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

    //các sản phẩm
    // hình ảnh bao gồm các hover như phóng to, xem chi tiết, thêm vào giỏ, yêu thích
    productList.insertAdjacentHTML("beforeend", `
  <div class="product-card" data-key="${dataKey}">
      <div class="product-image-wrapper">
          <img src="${p.image}" alt="${p.name}">
          <div class="product-icons">
              <span class="icon detail-icon" title="Xem chi tiết"><i class="fa fa-store">🏬</i></span>
              <span class="icon cart-icon" title="Thêm vào giỏ"><i class="fa fa-plus">➕</i></span>
              <span class="icon heart-icon ${p.fav ? 'filled' : ''}" title="Yêu thích"><i class="fa fa-heart"></i></span>
          </div>
      </div>
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <p class="brand">Hãng: ${p.brand}</p>
      <p>${descShort}</p>
  </div>
`);

  });

  // Gắn click mở overlay
  attachCardClick();
  attachCardHover(); //phóng to sản phẩm
  attachIconEvents(); // hover của icons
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
  const pagination = document.createElement("div");
  pagination.classList.add("pagination");

  // Nút Trang đầu
  const firstBtn = document.createElement("button");
  firstBtn.textContent = "<<";
  firstBtn.addEventListener("click", firstPage);
  pagination.appendChild(firstBtn);

  // Nút Trang trước
  const prevBtn = document.createElement("button");
  prevBtn.textContent = "<";
  prevBtn.addEventListener("click", prevPage);
  pagination.appendChild(prevBtn);

  // Các nút số trang
  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.textContent = i;
    if (i === currentPage) pageBtn.classList.add("active");
    pageBtn.addEventListener("click", () => goToPage(i));
    pagination.appendChild(pageBtn);
  }

  // Nút Trang tiếp theo
  const nextBtn = document.createElement("button");
  nextBtn.textContent = ">";
  nextBtn.addEventListener("click", nextPage);
  pagination.appendChild(nextBtn);

  // Nút Trang cuối
  const lastBtn = document.createElement("button");
  lastBtn.textContent = ">>";
  lastBtn.addEventListener("click", lastPage);
  pagination.appendChild(lastBtn);

  // Xóa pagination cũ và thêm mới
  const oldPagination = document.querySelector(".pagination");
  if (oldPagination) oldPagination.remove();

  productList.insertAdjacentElement("afterend", pagination);
}

function goToPage(page) {
  currentPage = page;
  renderProducts(brandFilter.value, sortSelect.value, searchInput.value);
}

function firstPage() {
  if (currentPage !== 1) {
    currentPage = 1;
    renderProducts(brandFilter.value, sortSelect.value, searchInput.value);
  }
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

function lastPage() {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  if (currentPage !== totalPages) {
    currentPage = totalPages;
    renderProducts(brandFilter.value, sortSelect.value, searchInput.value);
  }
}

//EVENT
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

//HÀM GIỎ HÀNG
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.textContent = count;
}

// CHẠY BAN ĐẦU 
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
});


//Onmousever
// phóng to sản phẩm khi rê chuột 
function attachCardHover() {
  const cards = document.querySelectorAll(".product-card");
  cards.forEach(card => {
    // Khi rê chuột vào
    card.addEventListener("mouseover", () => {
      card.classList.add("hovered");
    });

    // Khi rời chuột ra
    card.addEventListener("mouseout", () => {
      card.classList.remove("hovered");
    });
  });
}

// các hover của icons
function attachIconEvents() {
  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    const key = decodeURIComponent(card.getAttribute("data-key"));
    const [name, brand] = key.split("__");
    const fullList = JSON.parse(localStorage.getItem("products")) || [];
    const product = fullList.find(p => p.name === name && p.brand === brand);

    if (!product) return;


    // 1. Icon cửa hàng (xem chi tiết)
    const detailIcon = card.querySelector(".detail-icon");
    detailIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      sessionStorage.setItem("selectedProduct", JSON.stringify(product));
      openOverlay(); // hàm có sẵn của bạn
    });

    // 2. Icon dấu cộng (thêm vào giỏ)
    const cartIcon = card.querySelector(".cart-icon");
    cartIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      let cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const exist = cart.find(item => item.name === product.name && item.brand === product.brand);
      if (exist) {
        exist.qty += 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert("Đã thêm sản phẩm vào giỏ!");
    });
  });
}

// yêu thích
function attachIconEvents() {
  const hearts = document.querySelectorAll(".product-card .heart");

  hearts.forEach(heart => {
    heart.addEventListener("click", (e) => {
      e.stopPropagation(); // tránh mở overlay khi bấm ♥
      const card = heart.closest(".product-card");
      const key = decodeURIComponent(card.getAttribute("data-key"));
      const [name, brand] = key.split("__");

      let products = JSON.parse(localStorage.getItem("products")) || [];
      const idx = products.findIndex(item => item.name === name && item.brand === brand);
      if (idx === -1) return;

      // Toggle trạng thái
      if (heart.classList.contains("filled")) {
        heart.classList.remove("filled");
        products[idx].fav = false;
      } else {
        heart.classList.add("filled");
        products[idx].fav = true;
        alert("Đã thêm vào yêu thích");
      }

      // Lưu lại
      localStorage.setItem("products", JSON.stringify(products));
    });
  });
}


// 4. Icon yêu thích
const heartIcon = card.querySelector(".heart-icon");
heartIcon.addEventListener("click", (e) => {
  e.stopPropagation();
  let products = JSON.parse(localStorage.getItem("products")) || [];
  const idx = products.findIndex(item => item.name === product.name && item.brand === product.brand);
  if (idx === -1) return;

  if (heartIcon.classList.contains("filled")) {
    heartIcon.classList.remove("filled");
    products[idx].fav = false;
  } else {
    heartIcon.classList.add("filled");
    products[idx].fav = true;
    alert("Đã thêm vào yêu thích");
  }

  localStorage.setItem("products", JSON.stringify(products));
});
