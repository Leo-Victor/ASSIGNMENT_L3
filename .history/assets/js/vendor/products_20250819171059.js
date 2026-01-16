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

    productList.insertAdjacentHTML("beforeend", `
      <div class="product-card" data-key="${dataKey}">
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p class="price">${p.price}</p>
          <p class="brand">Hãng: ${p.brand}</p>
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

// ================== HÀM GIỎ HÀNG ==================
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.textContent = count;
}

// ================== CHẠY BAN ĐẦU ==================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
});



// Render sản phẩm
function renderProducts(products) {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  products.forEach((p, index) => {
    const item = document.createElement("div");
    item.className = "product-card";
    item.innerHTML = `
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-image" />
        <div class="icon-group">
          <span class="icon zoom" title="Phóng to" data-index="${index}">🔍</span>
          <span class="icon detail" title="Chi tiết" data-index="${index}">🏬</span>
          <span class="icon fav ${p.fav ? 'filled' : ''}" title="Yêu thích" data-index="${index}">♥</span>
          <span class="icon add" title="Thêm vào giỏ" data-index="${index}">➕</span>
        </div>
      </div>
      <h3>${p.name}</h3>
      <p>${p.price}</p>
    `;
    list.appendChild(item);
  });
}

// ====== nhóm onmouseover ======
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("product-list");

  // Phóng to sản phẩm
  list.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("zoom")) {
      const img = e.target.closest(".product-image-wrap").querySelector("img");
      img.style.transform = "scale(1.2)";
      img.style.transition = "0.3s";
    }
  });
  list.addEventListener("mouseout", (e) => {
    if (e.target.classList.contains("zoom")) {
      const img = e.target.closest(".product-image-wrap").querySelector("img");
      img.style.transform = "scale(1)";
    }
  });

  // Chi tiết (giữ nguyên cơ chế cũ)
  list.addEventListener("click", (e) => {
    if (e.target.classList.contains("detail")) {
      const idx = e.target.dataset.index;
      localStorage.setItem("selectedProduct", JSON.stringify(products[idx]));
      window.location.href = "product-detail.html";
    }
  });

  // Yêu thích
  list.addEventListener("click", (e) => {
    if (e.target.classList.contains("fav")) {
      const idx = e.target.dataset.index;
      let products = JSON.parse(localStorage.getItem("products")) || [];
      products[idx].fav = !products[idx].fav;
      localStorage.setItem("products", JSON.stringify(products));

      e.target.classList.toggle("filled");
      if (products[idx].fav) {
        alert("Đã yêu thích");
      }
    }
  });

  // Thêm vào giỏ
  list.addEventListener("click", (e) => {
    if (e.target.classList.contains("add")) {
      const idx = e.target.dataset.index;
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let products = JSON.parse(localStorage.getItem("products")) || [];

      const product = products[idx];
      const exist = cart.find(item => item.name === product.name && item.brand === product.brand);

      if (exist) {
        exist.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Đã thêm vào giỏ");
      updateCartCount();
    }
  });
});

