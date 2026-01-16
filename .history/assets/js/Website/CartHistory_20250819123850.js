document.addEventListener("DOMContentLoaded", () => {
        const tbody = document.getElementById("history-body");
        let history = JSON.parse(localStorage.getItem("orderHistory") || "[]");

        if (history.length === 0) {
          tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; padding:15px;">Chưa có đơn hàng nào.</td></tr>`;
          return;
        }

        history.forEach((order, idx) => {
          // Mã đơn hàng đơn giản: HD + số thứ tự + timestamp
          const orderId = "HD" + (idx + 1).toString().padStart(3, "0");

          // Danh sách sản phẩm dạng chuỗi
          const productsHtml = order.items
            .map(
              (item) =>
                `<div>
        <b>${item.name}</b> - SL: ${item.qty} - ${item.price}
      </div>`
            )
            .join("");

          const tr = document.createElement("tr");
          tr.innerHTML = `
      <td style="padding:12px; border-bottom:1px solid #ddd;">${order.date}</td>
      <td style="padding:12px; border-bottom:1px solid #ddd;">${orderId}</td>
      <td style="padding:12px; border-bottom:1px solid #ddd;">${productsHtml}</td>
    `;
          tbody.appendChild(tr);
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