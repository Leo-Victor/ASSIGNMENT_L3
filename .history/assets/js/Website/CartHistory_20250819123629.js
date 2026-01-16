document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.querySelector("#cart-table tbody");
  const subtotalEl = document.getElementById("subtotal");
  const grandTotalEl = document.getElementById("grand-total");
  const cartCount = document.getElementById("cart-count");

  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  let products = JSON.parse(localStorage.getItem("products") || "[]"); // từ admin
  let reviews = JSON.parse(localStorage.getItem("reviews") || "{}");

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function saveReviews() {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }

  function renderCart() {
    tbody.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
      const product = products.find(p => p.name === item.name);
      const maxQty = product ? product.quantity : item.qty;

      const price = parseInt(item.price.replace(/\D/g, "")) || 0;
      const total = price * item.qty;

      if (item.checked === undefined) item.checked = true;
      if (item.checked) subtotal += total;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><input type="checkbox" class="item-check" data-index="${index}" ${item.checked ? "checked" : ""}></td>
        <td>${item.name}</td>
        <td><img src="${item.image}" alt="${item.name}" width="60"></td>
        <td>${item.price}</td>
        <td>
          <button class="btn-qty" data-action="dec" data-index="${index}" ${item.qty <= 1 ? "disabled" : ""}>-</button>
          <span class="qty">${item.qty}</span>
          <button class="btn-qty" data-action="inc" data-index="${index}" ${item.qty >= maxQty ? "disabled" : ""}>+</button>
        </td>
        <td>${total.toLocaleString()} ₫</td>
        <td><button class="btn-remove" data-index="${index}">X</button></td>
      `;

      tbody.appendChild(tr);

      // Thêm khu vực đánh giá
      const ratingDiv = document.createElement("div");
      ratingDiv.classList.add("rating");
      ratingDiv.dataset.product = item.name;

      // Tạo sao (mặc định đen viền trắng)
      let starsHtml = "";
      for (let i = 1; i <= 5; i++) {
        starsHtml += `<span class="star" data-value="${i}" style="font-size:20px; cursor:pointer; color:black;">★</span>`;
      }

      ratingDiv.innerHTML = `
        <div>${starsHtml}</div>
        <p class="rating-msg"></p>
        <button class="btn-submit-review" data-product="${item.name}">Gửi đánh giá</button>
      `;

      tr.appendChild(document.createElement("td")).appendChild(ratingDiv);

      initRating(ratingDiv, item.name);
    });

    subtotalEl.textContent = subtotal.toLocaleString() + " ₫";
    grandTotalEl.textContent = subtotal.toLocaleString() + " ₫";
    cartCount.textContent = cart.reduce((a, b) => b.checked ? a + b.qty : a, 0);
  }

  // ⭐ Xử lý rating
  function initRating(container, productName) {
    const stars = container.querySelectorAll(".star");
    const msg = container.querySelector(".rating-msg");
    let selected = 0;

    // Nếu có review cũ → load lại
    if (reviews[productName] && reviews[productName].length > 0) {
      const lastReview = reviews[productName][reviews[productName].length - 1];
      selected = lastReview.stars;
      updateStars(stars, selected);
      msg.textContent = getLabel(selected);
    }

    stars.forEach(star => {
      star.addEventListener("click", () => {
        selected = parseInt(star.dataset.value);
        updateStars(stars, selected);
        msg.textContent = getLabel(selected);
        container.dataset.selected = selected;
      });
    });

    container.querySelector(".btn-submit-review").addEventListener("click", () => {
      if (!selected) {
        alert("Vui lòng chọn số sao trước khi gửi!");
        return;
      }
      if (!reviews[productName]) reviews[productName] = [];
      reviews[productName].push({ stars: selected, user: "guest" });
      saveReviews();
      alert("Đã gửi đánh giá cho " + productName);
    });
  }

  function updateStars(stars, selected) {
    stars.forEach((s, i) => {
      s.style.color = (i < selected) ? "gold" : "black";
    });
  }

  function getLabel(stars) {
    if (stars <= 1.5) return "Kém";
    if (stars <= 2.5) return "Ko tệ";
    if (stars <= 3.5) return "Bình thường";
    if (stars <= 4.5) return "Tốt";
    return "Tuyệt vời";
  }

  // Xử lý tăng/giảm/xóa
  tbody.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if (e.target.classList.contains("btn-qty")) {
      const product = products.find(p => p.name === cart[index].name);
      const maxQty = product ? product.quantity : cart[index].qty;

      if (e.target.dataset.action === "dec" && cart[index].qty > 1) {
        cart[index].qty--;
      }
      if (e.target.dataset.action === "inc" && cart[index].qty < maxQty) {
        cart[index].qty++;
      }
      saveCart();
      renderCart();
    }
    if (e.target.classList.contains("btn-remove")) {
      cart.splice(index, 1);
      saveCart();
      renderCart();
    }
  });

  // Xử lý checkbox
  tbody.addEventListener("change", (e) => {
    if (e.target.classList.contains("item-check")) {
      const index = e.target.dataset.index;
      cart[index].checked = e.target.checked;
      saveCart();
      renderCart();
    }
  });

  renderCart();
});

// 👉 Hàm cập nhật icon giỏ hàng
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  let count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = count;
}

  // Gọi hàm mỗi khi load trang
  document.addEventListener("DOMContentLoaded", updateCartCount);