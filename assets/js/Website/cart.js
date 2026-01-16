
  

  document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.querySelector("#cart-table tbody");
    const subtotalEl = document.getElementById("subtotal");
    const grandTotalEl = document.getElementById("grand-total");
    const cartCount = document.getElementById("cart-count");

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let products = JSON.parse(localStorage.getItem("products") || "[]"); // lấy từ admin

    function saveCart() {
      localStorage.setItem("cart", JSON.stringify(cart));
    }

    function renderCart() {
      tbody.innerHTML = "";
      let subtotal = 0;

      cart.forEach((item, index) => {
        const product = products.find(p => p.name === item.name);
        const maxQty = product ? product.quantity : item.qty;

        const price = parseInt(item.price.replace(/\D/g, "")) || 0;
        const total = price * item.qty;

        // Nếu item.checked không có, mặc định true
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
      });

      subtotalEl.textContent = subtotal.toLocaleString() + " ₫";
      grandTotalEl.textContent = subtotal.toLocaleString() + " ₫";
      cartCount.textContent = cart.reduce((a, b) => b.checked ? a + b.qty : a, 0);
    }

    // Xử lý sự kiện tăng/giảm/xóa và tick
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

  // Icon giỏ hàng
  // Hàm cập nhật số lượng hiển thị ở icon giỏ hàng
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
    document.getElementById("cart-count").textContent = count;
  }

  //Cập nhật số lượng icon khi nhấn nút
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = cart.reduce((sum, item) => sum + item.qty, 0); // tổng số lượng
    document.getElementById("cart-count").textContent = count;
  }