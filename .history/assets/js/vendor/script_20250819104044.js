function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(u => u.username === username && u.password === password);

  if (foundUser) {
    alert("Đăng nhập thành công!");
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    window.location.href = "index.html";
  } else {
    alert("Sai tên đăng nhập hoặc mật khẩu!");
  }
}

function register() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !password) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu nhập lại không khớp!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.username === username)) {
    alert("Tên đăng nhập đã tồn tại!");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Đăng ký thành công! Mời bạn đăng nhập.");
  window.location.href = "login.html";
}

// Hàm cập nhật số lượng hiển thị ở icon giỏ hàng
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
    document.getElementById("cart-count").textContent = count;
  }

  // Gọi hàm mỗi khi load trang
  document.addEventListener("DOMContentLoaded", updateCartCount);

