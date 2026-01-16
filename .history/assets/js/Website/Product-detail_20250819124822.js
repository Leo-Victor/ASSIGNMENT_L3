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
    <div class="wrap">
      <div class="gallery">
        <img id="hero" class="hero" src="${imgs[0] || ''}" alt="${p.name}">
        <div class="thumbs">
          ${imgs.map((src, i) => `<img class="thumb" data-src="${src}" alt="thumb ${i+1}" src="${src}">`).join('')}
        </div>
      </div>

      <div class="info">
        <h1 class="title">${p.name}</h1>
        <div class="price-wrap">
          <div class="price">${p.price || ''}</div>
          <button class="fav-btn" id="favBtn">
            <span class="heart">&#9825;</span>
          </button>
        </div>
        <div id="favText" class="fav-text"></div>
        <div class="meta">Hãng: <strong>${p.brand || ''}</strong> • Số lượng: <strong>${p.quantity ?? ''}</strong></div>
        <div class="desc">${p.desc ? p.desc : 'Chưa có mô tả.'}</div>

        <div class="qty-control">
          <button class="btn outline" id="decrease">-</button>
          <input type="number" id="qty" value="1" min="1" max="${p.quantity}" readonly>
          <button class="btn outline" id="increase">+</button>
        </div>

        <div class="actions">
          <button class="btn" id="addToCart">Thêm vào giỏ</button>
          <button class="btn outline" id="closeBtn">Đóng</button>
        </div>
      </div>
    </div>
  `;

  // Thumbnail click
  root.querySelectorAll('.thumb').forEach(t => {
    t.addEventListener('click', () => {
      document.getElementById('hero').src = t.getAttribute('data-src');
    });
  });

  // Qty control
  const qtyInput = document.getElementById('qty');
  document.getElementById('decrease').addEventListener('click', () => {
    let current = parseInt(qtyInput.value);
    if (current > 1) qtyInput.value = current - 1;
  });
  document.getElementById('increase').addEventListener('click', () => {
    let current = parseInt(qtyInput.value);
    if (current < p.quantity) qtyInput.value = current + 1;
  });

  // Add to cart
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

  // Close overlay
  document.getElementById('closeBtn').addEventListener('click', () => {
    window.parent && window.parent.postMessage({type:'closeOverlay'}, '*');
  });

  // Favorite (heart)
  const favBtn = document.getElementById('favBtn');
  const favText = document.getElementById('favText');
  let liked = false;
  favBtn.addEventListener('click', () => {
    liked = !liked;
    if (liked) {
      favBtn.querySelector('.heart').innerHTML = '&#9829;'; // trái tim đậm
      favBtn.querySelector('.heart').style.color = 'red';
      favText.innerText = 'Đã yêu thích';
    } else {
      favBtn.querySelector('.heart').innerHTML = '&#9825;'; // trái tim rỗng
      favBtn.querySelector('.heart').style.color = '#555';
      favText.innerText = '';
    }
  });
})();
