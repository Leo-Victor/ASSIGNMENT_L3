(function() {
  const root = document.getElementById('root');
  const raw = sessionStorage.getItem('selectedProduct');
  if (!raw) {
    root.innerHTML = '<div class="empty">Không có dữ liệu sản phẩm.</div>';
    return;
  }
  const p = JSON.parse(raw);
  const imgs = [p.image, p.image2, p.image3, p.image4].filter(Boolean);

  // check trạng thái yêu thích từ localStorage
  let favs = JSON.parse(localStorage.getItem('favs') || '[]');
  let isFav = favs.includes(p.id);

  root.innerHTML = `
    <div class="gallery">
      <img id="hero" class="hero" src="${imgs[0] || ''}" alt="${p.name}">
      <div class="thumbs">
        ${imgs.map((src, i) => `<img class="thumb" data-src="${src}" alt="thumb ${i+1}" src="${src}">`).join('')}
      </div>
    </div>
    <div class="info">
      <h1 class="title">${p.name}</h1>
      <div class="price-row">
    <div class="price">${p.price || ''}</div>
    <div class="fav-wrap">
      <span id="heart" class="heart ${isFav ? 'filled' : ''}">♥</span>
      <span id="favText" class="fav-text" style="${isFav ? '' : 'display:none'}">đã yêu thích</span>
    </div>
  </div>

      <div class="meta">Hãng: <strong>${p.brand || ''}</strong> • Số lượng: <strong>${p.quantity ?? ''}</strong></div>
      <div class="desc">${p.desc ? p.desc : 'Chưa có mô tả.'}</div>
      <div class="qty-control">
        <button class="btn outline" id="decrease">-</button>
        <input type="number" id="qty" value="1" min="1" max="${p.quantity}" readonly>
        <button class="btn outline" id="increase">+</button>
      </div>
      <div class="actions">
        <button class="btn" id="addToCart">Thêm vào giỏ</button>
        <button class="btn outline" onclick="window.parent && window.parent.postMessage({type:'closeOverlay'}, '*')">Đóng</button>
      </div>
    </div>
  `;

  // thumbnail
  root.querySelectorAll('.thumb').forEach(t => {
    t.addEventListener('click', () => {
      const src = t.getAttribute('data-src');
      document.getElementById('hero').src = src;
    });
  });

  // số lượng
  const qtyInput = document.getElementById('qty');
  document.getElementById('decrease').addEventListener('click', () => {
    let current = parseInt(qtyInput.value);
    if (current > 1) qtyInput.value = current - 1;
  });
  document.getElementById('increase').addEventListener('click', () => {
    let current = parseInt(qtyInput.value);
    if (current < p.quantity) qtyInput.value = current + 1;
  });

  // thêm vào giỏ
  document.getElementById('addToCart').addEventListener('click', () => {
    const qty = parseInt(qtyInput.value);
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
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
      checked: true
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert("Đã thêm sản phẩm vào giỏ");
  });

  // xử lý yêu thích
  const heart = document.getElementById('heart');
  const favText = document.getElementById('favText');

  heart.addEventListener('click', () => {
  let favs = JSON.parse(localStorage.getItem('favs') || '[]');
  if (heart.classList.contains('filled')) {
    // bỏ yêu thích
    heart.classList.remove('filled');
    favText.style.display = 'none';
    favs = favs.filter(id => id !== String(p.id));
  } else {
    // thêm yêu thích
    heart.classList.add('filled');
    favText.style.display = '';
    if (!favs.includes(String(p.id))) favs.push(String(p.id));
    alert("Đã yêu thích");
  }
  localStorage.setItem('favs', JSON.stringify(favs));
});

})();