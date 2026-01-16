document.addEventListener("DOMContentLoaded", () => {
    const checkoutForm = document.getElementById("checkout-form");
    const ckItems = document.getElementById("checkout-items");
    const ckSubtotalEl = document.getElementById("ck-subtotal");
    const ckGrandEl = document.getElementById("ck-grand");

    // Lấy giỏ hàng và chỉ lấy sản phẩm đã tick
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let selectedItems = cart.filter(item => item.checked);

    function renderCheckout() {
      ckItems.innerHTML = "";
      let subtotal = 0;

      selectedItems.forEach(item => {
        const price = parseInt(item.price.replace(/\D/g, "")) || 0;
        const total = price * item.qty;
        subtotal += total;

        const div = document.createElement("div");
        div.classList.add("checkout-item");
        div.innerHTML = `
          <div><b>${item.name}</b> - SL: ${item.qty}</div>
          <div>${total.toLocaleString()} ₫</div>
        `;
        ckItems.appendChild(div);
      });

      ckSubtotalEl.textContent = subtotal.toLocaleString() + " ₫";
      ckGrandEl.textContent = subtotal.toLocaleString() + " ₫";
    }

    renderCheckout();

    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (selectedItems.length === 0) {
        alert("Vui lòng chọn sản phẩm để thanh toán!");
        return;
      }

      // Lấy thông tin khách hàng từ form
      const orderInfo = {
        name: document.getElementById("fullname").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        email: document.getElementById("email").value,
        items: selectedItems,
        date: new Date().toLocaleString(),
      };

      // Lưu vào lịch sử đơn hàng
      let history = JSON.parse(localStorage.getItem("orderHistory") || "[]");
      history.push(orderInfo);
      localStorage.setItem("orderHistory", JSON.stringify(history));

      // ✅ Cập nhật lại số lượng trong kho (products)
      let products = JSON.parse(localStorage.getItem("products") || "[]");
      selectedItems.forEach(item => {
        const p = products.find(pr => pr.name === item.name);
        if (p) {
          p.quantity = Math.max(0, p.quantity - item.qty); // không cho âm
        }
      });
      localStorage.setItem("products", JSON.stringify(products));

      // Giữ lại sản phẩm chưa tick trong giỏ
      let remaining = cart.filter(item => !item.checked);
      localStorage.setItem("cart", JSON.stringify(remaining));

      alert("Thanh toán thành công! Đơn hàng đã được lưu.");
      window.location.href = "CartHistory.html";
    });
  });

  // Hàm cập nhật số lượng hiển thị ở icon giỏ hàng
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
    document.getElementById("cart-count").textContent = count;
  }

  // Gọi hàm mỗi khi load trang
  document.addEventListener("DOMContentLoaded", updateCartCount);