(function() {
  const root = document.getElementById('root');
  const raw = sessionStorage.getItem('selectedProduct');
  if (!raw) {
    root.innerHTML = '<div class="empty">Không có dữ liệu sản phẩm.</div>';
    return;
  }
  const p = JSON.parse(raw);

  const imgs = [p.image, p.image2, p.image3, p.image4].filter(Boolean);

  root.innerHTML = `
    <div class="gallery">
      <img id="hero" class="hero" src="${imgs[0] || ''}" alt="${p.name}">
      <div class="thumbs">
        ${imgs.map((src, i) => `<img class="thumb" data-src="${src}" alt="thumb ${i+1}" src="${src}">`).join('')}
      </div>
    </div>

    <div class="info">
      <h1 class="title">${p.name}</h1>
      <div class="price">${p.price || ''}</div>
      <div class="meta">Hãng: <strong>${p.brand || ''}</strong> • Số lượng: <strong>${p.quantity ?? ''}</strong></div>
      <div class="desc">${p.desc ? p.desc : 'Chưa có mô tả.'}</div>
      <div class="actions">
        <div class="qty-control">
          <button class="btn outline" id="decrease">-</button>
          <input type="number" id="qty" value="1" min="1" max="${p.quantity}" readonly> 
          <button class="btn outline" id="increase">+</button>
        </div> <br>
        <button class="btn" id="addToCart">Thêm vào giỏ</button>
        <button class="btn outline" onclick="window.parent && window.parent.postMessage({type:'closeOverlay'}, '*')">Đóng</button>
      </div>
    </div>
  `;

  // Chọn ảnh thumbnail
  root.querySelectorAll('.thumb').forEach(t => {
    t.addEventListener('click', () => {
      const src = t.getAttribute('data-src');
      document.getElementById('hero').src = src;
    });
  });

  // Số lượng
  const qtyInput = document.getElementById('qty');
  document.getElementById('decrease').addEventListener('click', () => {
    let current = parseInt(qtyInput.value);
    if (current > 1) qtyInput.value = current - 1;
  });
  document.getElementById('increase').addEventListener('click', () => {
    let current = parseInt(qtyInput.value);
    if (current < p.quantity) qtyInput.value = current + 1;
  });

  // 👉 Xử lý thêm vào giỏ
  document.getElementById('addToCart').addEventListener('click', () => {
  const qty = parseInt(qtyInput.value);
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  
  // Kiểm tra sản phẩm cùng tên
  const exists = cart.find(item => item.name === p.name);
  if (exists) {
    alert("Hãy chọn sản phẩm khác, sản phẩm này bạn không thể thêm");
    return;
  }

  cart.push({
    id: p.id,
    name: p.name,
    price: p.price,
    image: imgs[0] || '',
    qty: qty,
    checked: true  // mặc định tính vào tổng
  });

  localStorage.setItem('cart', JSON.stringify(cart));
  alert("Đã thêm sản phẩm vào giỏ");
});

})();