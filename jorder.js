/* ─────────────────────────────────────
   ORDER PAGE LOGIC
───────────────────────────────────── */

/* Cart state: { name, price, qty } per product */
var cart = {};

/* ── Wire up qty buttons ── */
document.querySelectorAll('.order-card').forEach(function(card) {
  var name  = card.dataset.name;
  var price = parseInt(card.dataset.price, 10);
  var qtyEl = card.querySelector('.qty');
  var plus  = card.querySelector('.plus');
  var minus = card.querySelector('.minus');

  plus.addEventListener('click', function() {
    if (!cart[name]) cart[name] = { name: name, price: price, qty: 0 };
    cart[name].qty++;
    qtyEl.textContent = cart[name].qty;
    updateCart();
    animatePulse(card);
  });

  minus.addEventListener('click', function() {
    if (!cart[name] || cart[name].qty === 0) return;
    cart[name].qty--;
    qtyEl.textContent = cart[name].qty;
    if (cart[name].qty === 0) delete cart[name];
    updateCart();
  });
});

/* ── Rebuild cart summary panel ── */
function updateCart() {
  var container = document.getElementById('cartItems');
  var totalEl   = document.getElementById('cartTotal');
  var keys      = Object.keys(cart);
  var total     = 0;

  container.innerHTML = '';

  if (keys.length === 0) {
    container.innerHTML = '<p class="empty-msg">No items added yet.</p>';
    totalEl.textContent = '₹0';
    return;
  }

  keys.forEach(function(k) {
    var item     = cart[k];
    var subtotal = item.price * item.qty;
    total       += subtotal;

    var row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML =
      '<div>' +
        '<div class="cart-item-name">' + item.name + '</div>' +
        '<div class="cart-item-sub">x' + item.qty + ' &times; &#8377;' + item.price + '</div>' +
      '</div>' +
      '<div class="cart-item-price">&#8377;' + subtotal + '</div>';
    container.appendChild(row);
  });

  totalEl.textContent = '₹' + total;
}

/* ── Card pulse animation on add ── */
function animatePulse(card) {
  card.style.transition = 'transform 0.15s';
  card.style.transform  = 'scale(1.04)';
  setTimeout(function() {
    card.style.transform = '';
  }, 150);
}

/* ── Place Order button ── */
document.getElementById('placeOrderBtn').addEventListener('click', function() {
  var name    = document.getElementById('fname').value.trim();
  var phone   = document.getElementById('fphone').value.trim();
  var address = document.getElementById('faddress').value.trim();
  var keys    = Object.keys(cart);

  /* Validation */
  if (keys.length === 0) {
    shake(document.querySelector('.order-grid'));
    return;
  }
  if (!name || !phone || !address) {
    shake(document.querySelector('.delivery-form'));
    return;
  }

  /* Build confirmation message */
  var itemList = keys.map(function(k) {
    return cart[k].qty + 'x ' + cart[k].name;
  }).join(', ');

  var pay = document.querySelector('input[name="pay"]:checked').value;
  var payLabel = { cod: 'Cash on Delivery', upi: 'UPI / GPay', card: 'Card' }[pay];

  document.getElementById('modalMsg').textContent =
    'Hey ' + name + '! Your order (' + itemList + ') is confirmed via ' + payLabel + '. Get ready to smile!';

  /* Show modal */
  document.getElementById('modalOverlay').classList.add('show');
});

/* ── Shake helper for validation feedback ── */
function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; /* reflow */
  el.style.animation = 'shake 0.4s ease';
  setTimeout(function() { el.style.animation = ''; }, 400);
}

/* Inject shake keyframe */
(function() {
  var style = document.createElement('style');
  style.textContent =
    '@keyframes shake {' +
    '0%,100% { transform: translateX(0); }' +
    '20%      { transform: translateX(-8px); }' +
    '40%      { transform: translateX(8px); }' +
    '60%      { transform: translateX(-5px); }' +
    '80%      { transform: translateX(5px); }' +
    '}';
  document.head.appendChild(style);
})();

/* ── Scroll reveal on order page ── */
var revealObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function(el) {
  revealObs.observe(el);
});