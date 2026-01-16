document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("product-form");
  const tableBody = document.querySelector("#admin-table tbody");
  const brandFilter = document.getElementById("brand-filter");
  const sortSelect = document.getElementById("sort-select");



  //danh sách
  let products = JSON.parse(localStorage.getItem("products")) || [];
  // 5 sản phẩm mẫu

        const sampleProducts = [
          {
            name: "iPhone 14 Pro Max 128GB",
            price: "29.990.000 ₫",
            quantity: 10,
            brand: "Apple",
            image: "images/phones/Apple/iphone14promax.jpg",
            image2: "images/phones/Apple/iphone14promax-2.jpg",
            image3: "images/phones/Apple/iphone14promax-3.jpg",
            image4: "images/phones/Apple/iphone14promax-4.jpg",
            desc: "Màn hình 6.7 inch OLED, chip A16 Bionic, camera 48MP."
          },
          {
            name: "Điện thoại Samsung Galaxy A56 5G - Hàng chính hãng",
            price: "6.990.000 ₫",
            quantity: 15,
            brand: "Samsung",
            image: "images/phones/SamSung/SamSung_Galaxy_A56_5G.png",
            image2: "images/phones/SamSung/Samung_Galaxy_A56_5G(2).png",
            image3: "images/phones/SamSung/SamSung_Galaxy_A56_5G(3).png",
            image4: "images/phones/SamSung/SamSung_Galaxy_A56_5G(4).png",
            desc: "Rất đẹp, tiện."
          },
          {
            name: "Xiaomi Redmi Note 12 8/256",
            price: "18.490.000 ₫",
            quantity: 20,
            brand: "Xiaomi",
            image: "images/phones/Xiaomi/xiaomi-redmi-note-12.jpg",
            desc: "Màn hình AMOLED 6.73 inch, Snapdragon 8 Gen 2, camera Leica."
          },
          {
            name: "OPPO Find X5 Pro 12GB/256GB",
            price: "24.990.000 ₫",
            quantity: 12,
            brand: "OPPO",
            image: "images/phones/OPPO/oppo-a93-den.jpg",
            desc: "Màn hình AMOLED 6.7 inch, Snapdragon 8 Gen 1, camera Hasselblad."
          },
          {
            name: "iPhone 14 Pro Max 256GB",
            price: "2.300.000 ₫",
            quantity: 30,
            brand: "Apple",
            image: "images/phones/Apple/iphone14promax.jpg",
            desc: "Màn hình Super Retina XDR 6.7 inch, chip A16 Bionic, camera 48MP."
          },
          

          {
            name: "Samsung Galaxy S23 Ultra 12GB/256GB",
            price: "26.990.000 ₫",
            quantity: 18,
            brand: "Samsung",
            image: "images/phones/SamSung/galaxy-s23-ultra.jpg",
            image2: "images/phones/SamSung/galaxy-s23-ultra-2.jpg",
            desc: "Màn hình Dynamic AMOLED 2X 6.8 inch, Snapdragon 8 Gen 2, bút S-Pen."
          },
          {
            name: "iPhone 15 Pro Max 256GB",
            price: "34.990.000 ₫",
            quantity: 25,
            brand: "Apple",
            image: "images/phones/Apple/iphone15promax.jpg",
            image2: "images/phones/Apple/iphone15promax-2.jpg",
            image3: "images/phones/Apple/iphone15promax-3.jpg",
            desc: "Khung titan siêu nhẹ, chip A17 Pro, camera Telephoto 5x."
          },
          {
            name: "Xiaomi 13 Pro 12GB/512GB",
            price: "21.490.000 ₫",
            quantity: 10,
            brand: "Xiaomi",
            image: "images/phones/Xiaomi/xiaomi-13-pro.jpg",
            desc: "Màn hình AMOLED 6.73 inch, Snapdragon 8 Gen 2, camera Leica 50MP."
          },
          {
            name: "OPPO Reno10 Pro+ 5G",
            price: "16.990.000 ₫",
            quantity: 20,
            brand: "OPPO",
            image: "images/phones/OPPO/oppo-reno10-pro-plus.jpg",
            image2: "images/phones/OPPO/oppo-reno10-pro-plus-2.jpg",
            image3: "images/phones/OPPO/oppo-reno10-pro-plus-3.jpg",
            desc: "Camera chân dung Telephoto, Snapdragon 8+ Gen 1, sạc nhanh 100W."
          }




        ];

        // ✅ Thêm vào products nếu chưa có
        sampleProducts.forEach(sp => {
          const exists = products.some(p => p.name === sp.name && p.brand === sp.brand);
          if (!exists) {
            products.push(sp);
          }
        });

        localStorage.setItem("products", JSON.stringify(products));



// Thêm dữ liệu mẫu chỉ 1 lần
if (!localStorage.getItem("products") || products.length === 0) {
  products = [
    {
      name: "iPhone 14 Pro Max 128GB",
            price: "29.990.000 ₫",
            quantity: 10,
            brand: "Apple",
            image: "images/phones/Apple/iphone14promax.jpg",
            image2: "images/phones/Apple/iphone14promax-2.jpg",
            image3: "images/phones/Apple/iphone14promax-3.jpg",
            image4: "images/phones/Apple/iphone14promax-4.jpg",
            desc: "Màn hình 6.7 inch OLED, chip A16 Bionic, camera 48MP."
    },
    {
      name: "Điện thoại Samsung Galaxy A56 5G - Hàng chính hãng",
            price: "6.990.000 ₫",
            quantity: 15,
            brand: "Samsung",
            image: "images/phones/SamSung/SamSung_Galaxy_A56_5G.png",
            image2: "images/phones/SamSung/SamSung_Galaxy_A56_5G(2).png",
            image3: "images/phones/SamSung/SamSung_Galaxy_A56_5G(3).png",
            image4: "images/phones/SamSung/SamSung_Galaxy_A56_5G(4).png",
            desc: "Rất đẹp, tiện."
    },
    {
      name: "Xiaomi Redmi Note 12 8/256",
            price: "18.490.000 ₫",
            quantity: 20,
            brand: "Xiaomi",
            image: "images/phones/Xiaomi/xiaomi-redmi-note-12.jpg",
            desc: "Màn hình AMOLED 6.73 inch, Snapdragon 8 Gen 2, camera Leica."
    },
    {
      name: "OPPO Find X5 Pro 12GB/256GB",
            price: "24.990.000 ₫",
            quantity: 12,
            brand: "OPPO",
            image: "images/phones/OPPO/oppo-a93-den.jpg",
            desc: "Màn hình AMOLED 6.7 inch, Snapdragon 8 Gen 1, camera Hasselblad."
    },
    {
      name: "iPhone 14 Pro Max 256GB",
            price: "2.300.000 ₫",
            quantity: 30,
            brand: "Apple",
            image: "images/phones/Apple/iphone14promax.jpg",
            desc: "Màn hình Super Retina XDR 6.7 inch, chip A16 Bionic, camera 48MP."
    },


    {
     name: "Samsung Galaxy S23 Ultra 12GB/256GB",
            price: "26.990.000 ₫",
            quantity: 18,
            brand: "Samsung",
            image: "images/phones/SamSung/galaxy-s23-ultra.jpg",
            image2: "images/phones/SamSung/galaxy-s23-ultra-2.jpg",
            desc: "Màn hình Dynamic AMOLED 2X 6.8 inch, Snapdragon 8 Gen 2, bút S-Pen."
          },
          {
     name: "iPhone 15 Pro Max 256GB",
            price: "34.990.000 ₫",
            quantity: 25,
            brand: "Apple",
            image: "images/phones/Apple/iphone15promax.jpg",
            image2: "images/phones/Apple/iphone15promax-2.jpg",
            image3: "images/phones/Apple/iphone15promax-3.jpg",
            desc: "Khung titan siêu nhẹ, chip A17 Pro, camera Telephoto 5x."
          },
          {
     name: "Xiaomi 13 Pro 12GB/512GB",
            price: "21.490.000 ₫",
            quantity: 10,
            brand: "Xiaomi",
            image: "images/phones/Xiaomi/xiaomi-13-pro.jpg",
            desc: "Màn hình AMOLED 6.73 inch, Snapdragon 8 Gen 2, camera Leica 50MP."
          },
          {
     name: "OPPO Reno10 Pro+ 5G",
            price: "16.990.000 ₫",
            quantity: 20,
            brand: "OPPO",
            image: "images/phones/OPPO/oppo-reno10-pro-plus.jpg",
            image2: "images/phones/OPPO/oppo-reno10-pro-plus-2.jpg",
            image3: "images/phones/OPPO/oppo-reno10-pro-plus-3.jpg",
            desc: "Camera chân dung Telephoto, Snapdragon 8+ Gen 1, sạc nhanh 100W."
          }
  ];

  localStorage.setItem("products", JSON.stringify(products));
}




  let editIndex = null;

  renderTable();

  // Validate nhập liệu cơ bản
  document.getElementById("p-name").addEventListener("input", function () {
    if (this.value.trim()) showError("p-name", "");
  });
  document.getElementById("p-price").addEventListener("input", function () {
    if (/^\d+$/.test(this.value)) showError("p-price", "");
  });
  document.getElementById("p-quantity").addEventListener("input", function () {
    if (this.value >= 0 && this.value <= 1000) showError("p-quantity", "");
  });

  // Thêm hoặc sửa sản phẩm
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("p-name").value.trim();
    const price = document.getElementById("p-price").value.trim();
    const quantity = document.getElementById("p-quantity").value.trim();
    const brand = document.getElementById("p-brand").value;
    const image = document.getElementById("p-image").value.trim();
    const image2 = document.getElementById("p-image2").value.trim();
    const image3 = document.getElementById("p-image3").value.trim();
    const image4 = document.getElementById("p-image4").value.trim();
    const desc = document.getElementById("p-desc").value.trim();

    let isValid = true;
    if (!name) {
      showError("p-name", "Vui lòng nhập tên sản phẩm");
      isValid = false;
    }
    if (!price || !/^\d+$/.test(price)) {
      showError("p-price", "Giá phải là số");
      isValid = false;
    }
    if (quantity === "" || isNaN(quantity) || quantity < 0 || quantity > 1000) {
      showError("p-quantity", "Số lượng phải từ 0–1000");
      isValid = false;
    }
    if (!isValid) return;

    const product = {
      name,
      price: parseInt(price).toLocaleString("vi-VN") + " ₫",
      quantity: parseInt(quantity),
      brand,
      image,
      image2,
      image3,
      image4,
      desc,
      fav: false
    };

    if (editIndex !== null) {
      products[editIndex] = product;
      editIndex = null;
    } else {
      products.push(product);
    }

    localStorage.setItem("products", JSON.stringify(products));
    renderTable(brandFilter.value, sortSelect.value);
    form.reset();
  });

  // Filter theo hãng
  brandFilter.addEventListener("change", function () {
    renderTable(this.value, sortSelect.value);
  });

  // Sắp xếp
  sortSelect.addEventListener("change", function () {
    renderTable(brandFilter.value, this.value);
  });

  // Render bảng sản phẩm
  function renderTable(filterBrand = "All", sortType = "default") {
    let filteredProducts = products.slice();

    // Lọc theo hãng
    if (filterBrand !== "All") {
      filteredProducts = filteredProducts.filter(p => p.brand === filterBrand);
    }

    // Sắp xếp
    if (sortType === "price-asc") {
      filteredProducts.sort((a, b) => parseInt(a.price.replace(/[^\d]/g, "")) - parseInt(b.price.replace(/[^\d]/g, "")));
    } else if (sortType === "price-desc") {
      filteredProducts.sort((a, b) => parseInt(b.price.replace(/[^\d]/g, "")) - parseInt(a.price.replace(/[^\d]/g, "")));
    } else if (sortType === "name-asc") {
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === "name-desc") {
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    tableBody.innerHTML = "";

    filteredProducts.forEach((p, index) => {
      let descShort = p.desc || "";
      if (descShort.length > 30) descShort = descShort.substring(0, 30) + "...";

      // xuống dòng mỗi 30 ký tự tên sản phẩm
      let nameFormatted = p.name.replace(/(.{30})/g, "$1<br>");

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${nameFormatted}</td>
        <td>${p.price}</td>
        <td>${p.quantity}</td>
        <td>${p.brand}</td>
        <td>${p.image ? `<img src="${p.image}" alt="${p.name}" width="50">` : ""}</td>
        <td>${descShort}</td>
        <td>
          <button class="btn-edit" data-index="${index}">Sửa</button>
          <button class="btn-delete" data-index="${index}">Xóa</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });

    attachEditDeleteEvents();
  }

  // Gắn lại event cho nút Sửa và Xóa
  function attachEditDeleteEvents() {
    document.querySelectorAll(".btn-edit").forEach(btn => {
      btn.addEventListener("click", function () {
        const i = parseInt(this.getAttribute("data-index"));
        editIndex = i;
        const p = products[i];
        document.getElementById("p-name").value = p.name;
        document.getElementById("p-price").value = p.price.replace(/[^\d]/g, "");
        document.getElementById("p-quantity").value = p.quantity;
        document.getElementById("p-brand").value = p.brand;
        document.getElementById("p-image").value = p.image;
        document.getElementById("p-image2").value = p.image2;
        document.getElementById("p-image3").value = p.image3;
        document.getElementById("p-image4").value = p.image4;
        document.getElementById("p-desc").value = p.desc;
      });
    });

    document.querySelectorAll(".btn-delete").forEach(btn => {
      btn.addEventListener("click", function () {
        const i = parseInt(this.getAttribute("data-index"));
        if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
          products.splice(i, 1);
          localStorage.setItem("products", JSON.stringify(products));
          renderTable(brandFilter.value, sortSelect.value);
        }
      });
    });
  }

  // Hiển thị lỗi
  function showError(id, message) {
    const errEl = document.querySelector(`.error[data-for="${id}"]`);
    if (errEl) {
      errEl.textContent = message;
      errEl.style.color = "red";
    }
  }
});


// Hàm cập nhật số lượng hiển thị ở icon giỏ hàng
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = cart.reduce((sum, item) => sum + item.qty, 0); // tính tổng số lượng sản phẩm
    document.getElementById("cart-count").textContent = count;
  }

  // Gọi hàm mỗi khi load trang
  document.addEventListener("DOMContentLoaded", updateCartCount);
